#!/usr/bin/env python3
"""Validate source policies with a real core, using loopback HTTP only.

Set MCLASH_TEST_CORE to run. No host firewall, routes or router are changed.
"""
import contextlib
import http.client
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import socket
import subprocess
import tempfile
import threading
import time

ROOT = Path(__file__).resolve().parents[2]
CORE = os.environ.get('MCLASH_TEST_CORE')
if not CORE:
    raise SystemExit('Source-policy core test skipped: set MCLASH_TEST_CORE')

BRIDGE = ROOT / 'luci-app-mclash/htdocs/luci-static/resources/mclash/overrides.js'
JS = """global.self=global;const fs=require('node:fs');
const Module=new Function('baseclass',fs.readFileSync(process.argv[1],'utf8'))({extend:m=>function(){Object.assign(this,m)}});
const out=new Module().call(process.argv[4]||'network',process.argv[2],JSON.parse(process.argv[3]));
process.stdout.write(typeof out==='string'?out:JSON.stringify(out));"""


def free_port():
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        return sock.getsockname()[1]


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def do_CONNECT(self):
        self.send_response(200)
        self.end_headers()
        self.close_connection = False
        self.handle_one_request()
        self.close_connection = True

    def do_GET(self):
        body = self.server.marker.encode()
        self.send_response(200)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_args):
        pass


with contextlib.ExitStack() as stack:
    servers = []
    for marker in ['Origin', 'Node A', 'Node B', 'Alternate']:
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        server.marker = marker
        stack.callback(server.server_close)
        stack.callback(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        servers.append(server)
    origin, a, b, alternate = [s.server_port for s in servers]
    mixed, controller = free_port(), free_port()
    base = f'''log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies:
  - {{name: A, type: http, server: 127.0.0.1, port: {a}}}
  - {{name: B, type: http, server: 127.0.0.1, port: {b}}}
proxy-groups: []
rules: ["MATCH,DIRECT"]
'''
    options = dict(mode='tproxy', interfaces=['br-lan'], lan=False, router=False,
                   ipv6=True, access=['127.0.0.2-127.0.0.3', '127.0.0.5', 'fd00::10'],
                   accessPolicies={'127.0.0.2-127.0.0.3': 'A', '127.0.0.5': 'B', 'fd00::10': 'B'})
    cache = ROOT / '.build-cache'
    cache.mkdir(exist_ok=True)
    work = Path(stack.enter_context(tempfile.TemporaryDirectory(prefix='source-policy-', dir=cache)))
    generated = {}
    for resource in ['GeoIP.dat','GeoSite.dat']:
        (work/resource).symlink_to(ROOT/'luci-app-mclash/root/etc/mclash'/resource)
    for mode in ['tun', 'tproxy']:
        config = subprocess.check_output(['node', '-e', JS, str(BRIDGE), base,
                                          json.dumps({**options, 'mode': mode})], text=True)
        path = work / f'{mode}.yaml'
        path.write_text(config)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(path)],
                                 text=True, capture_output=True, timeout=30)
        assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
        generated[mode] = config
    source_rules = {'127.0.0.2-127.0.0.3': [f'DST-PORT,{origin},A','MATCH,DIRECT'],
                    '127.0.0.5': ['DOMAIN-SUFFIX,no-match.invalid,A','MATCH,B']}
    geo_options = {**options,'accessPolicies':{},'accessSubRules':{
        '127.0.0.2-127.0.0.3':['GEOSITE,cn,DIRECT','GEOIP,CN,DIRECT','MATCH,A'],
        '127.0.0.5':['DOMAIN-SUFFIX,netflix.com,A','MATCH,B']}}
    geo_config=subprocess.check_output(['node','-e',JS,str(BRIDGE),'geodata-mode: true\n'+base,json.dumps(geo_options)],text=True)
    geo_path=work/'geo-subrules.yaml'
    geo_path.write_text(geo_config)
    geo_checked=subprocess.run([CORE,'-t','-d',str(work),'-f',str(geo_path)],capture_output=True,text=True,timeout=30)
    assert geo_checked.returncode==0,geo_checked.stdout+geo_checked.stderr
    for mode in ['tun','tproxy']:
        config = subprocess.check_output(['node','-e',JS,str(BRIDGE),base,
            json.dumps({**options,'mode':mode,'accessPolicies':{},'accessSubRules':source_rules})],text=True)
        path=work/f'{mode}-subrules.yaml'
        path.write_text(config)
        checked=subprocess.run([CORE,'-t','-d',str(work),'-f',str(path)],capture_output=True,text=True,timeout=30)
        assert checked.returncode==0,checked.stdout+checked.stderr
        generated['subrules']=config
    for scenario in ['nodes','default','subrules']:
        default = scenario == 'default'
        config = generated['tproxy']
        if scenario == 'subrules':
            config = generated['subrules']
        if default:
            config = subprocess.check_output(['node', '-e', JS, str(BRIDGE), config,
                                              json.dumps({**options, 'accessPolicies': {}})], text=True)
        # Exercise core rule dispatch without installing capture or routing marks.
        # The unmodified generated configurations were validated above.
        config = config.replace('routing-mark: 359', 'routing-mark: 0').replace('tproxy-port: 7893', 'tproxy-port: 0')
        config = config.replace('bind-address: "*"', 'bind-address: 127.0.0.1')
        config = config.replace('listen: "[::]:1053"', f'listen: 127.0.0.1:{free_port()}')
        path = work / 'runtime.yaml'
        path.write_text(config)
        with (work / 'core.log').open('w') as log:
            process = subprocess.Popen([CORE, '-d', str(work), '-f', str(path)], stdout=log, stderr=log)
            try:
                for _ in range(100):
                    if process.poll() is not None:
                        raise AssertionError('Core exited before becoming ready')
                    try:
                        with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                            time.sleep(.2)
                            break
                    except OSError:
                        time.sleep(.05)
                else:
                    raise AssertionError('Core did not become ready')
                for source, expected in [('127.0.0.2', 'Node A'), ('127.0.0.3', 'Node A'),
                                         ('127.0.0.4', 'Origin'), ('127.0.0.5', 'Node B')]:
                    connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5,
                                                            source_address=(source, 0))
                    try:
                        connection.request('GET', f'http://127.0.0.1:{origin}/')
                        response = connection.getresponse()
                        actual = response.read().decode()
                        wanted = 'Origin' if default else expected
                        assert response.status == 200 and actual == wanted, (scenario,source,response.status,wanted,actual,(work / 'core.log').read_text())
                    finally:
                        connection.close()
                if scenario == 'subrules':
                    for source,wanted in [('127.0.0.2','Alternate'),('127.0.0.3','Alternate'),('127.0.0.5','Node B')]:
                        connection=http.client.HTTPConnection('127.0.0.1',mixed,timeout=5,source_address=(source,0))
                        try:
                            connection.request('GET',f'http://127.0.0.1:{alternate}/fallback')
                            response=connection.getresponse()
                            actual=response.read().decode()
                            assert response.status==200 and actual==wanted,(source,wanted,actual)
                        finally:
                            connection.close()
            finally:
                process.terminate()
                process.wait(timeout=10)
    # Verify provider edit preserves SRC-IP-CIDR rules and deleteProvider preserves SUB-RULE entries.
    rule_state = json.dumps({
        'rules': [{'text': 'RULE-SET,used-set,DIRECT', 'enabled': True}, {'text': 'MATCH,DIRECT', 'enabled': True}],
        'providers': {
            'used-set': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.example.org']},
            'unused-set': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.unused.example']},
        },
    })
    provider_base = f'''# Mclash rule-state: {rule_state}
log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies:
  - {{name: A, type: http, server: 127.0.0.1, port: {a}}}
  - {{name: B, type: http, server: 127.0.0.1, port: {b}}}
proxy-groups: []
rule-providers:
  used-set: {{type: inline, behavior: domain, payload: [+.example.org]}}
  unused-set: {{type: inline, behavior: domain, payload: [+.unused.example]}}
rules:
  - RULE-SET,used-set,DIRECT
  - MATCH,DIRECT
'''
    node_policy_cfg = subprocess.check_output(['node', '-e', JS, str(BRIDGE), provider_base,
        json.dumps({**options, 'mode': 'tproxy', 'access': ['127.0.0.2-127.0.0.3', '127.0.0.5'],
                    'accessPolicies': {'127.0.0.2-127.0.0.3': 'A', '127.0.0.5': 'B'}})], text=True)
    after_provider_edit = subprocess.check_output(['node', '-e', JS, str(BRIDGE), node_policy_cfg,
        json.dumps({'oldName': 'used-set', 'name': 'used-set', 'provider': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.edited.example']}}), 'provider'], text=True)
    edited_path = work / 'after-provider-edit.yaml'
    edited_path.write_text(after_provider_edit)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(edited_path)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    assert "rules:\n  - 'SRC-IP-CIDR,127.0.0.2/31,A'\n  - 'SRC-IP-CIDR,127.0.0.5/32,B'\n  - 'RULE-SET,used-set,DIRECT'\n  - 'MATCH,DIRECT'" in after_provider_edit, after_provider_edit

    subrule_cfg = subprocess.check_output(['node', '-e', JS, str(BRIDGE), provider_base,
        json.dumps({**options, 'mode': 'tproxy', 'access': ['127.0.0.2-127.0.0.3', '127.0.0.5'],
                    'accessPolicies': {'127.0.0.2-127.0.0.3': 'A'},
                    'accessSubRules': {'127.0.0.5': ['RULE-SET,used-set,DIRECT', 'MATCH,B']}})], text=True)
    after_provider_delete = subprocess.check_output(['node', '-e', JS, str(BRIDGE), subrule_cfg,
        json.dumps({'name': 'unused-set'}), 'deleteProvider'], text=True)
    deleted_path = work / 'after-provider-delete.yaml'
    deleted_path.write_text(after_provider_delete)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(deleted_path)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    assert "rules:\n  - 'SRC-IP-CIDR,127.0.0.2/31,A'\n  - 'SUB-RULE,(SRC-IP-CIDR,127.0.0.5/32),mclash-source-1'\n  - 'RULE-SET,used-set,DIRECT'\n  - 'MATCH,DIRECT'" in after_provider_delete, after_provider_delete
    assert 'mclash-source-1:' in after_provider_delete

    # Runtime check on the post-provider-edit config confirms SRC-IP-CIDR routing remains active.
    live_cfg = after_provider_edit.replace('routing-mark: 359', 'routing-mark: 0').replace('tproxy-port: 7893', 'tproxy-port: 0')
    live_cfg = live_cfg.replace('bind-address: "*"', 'bind-address: 127.0.0.1').replace('listen: "[::]:1053"', f'listen: 127.0.0.1:{free_port()}')
    live_path = work / 'provider-edit-live.yaml'
    live_path.write_text(live_cfg)
    with (work / 'provider-core.log').open('w') as log:
        process = subprocess.Popen([CORE, '-d', str(work), '-f', str(live_path)], stdout=log, stderr=log)
        try:
            for _ in range(100):
                if process.poll() is not None:
                    raise AssertionError('Core exited before becoming ready')
                try:
                    with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                        time.sleep(.2)
                        break
                except OSError:
                    time.sleep(.05)
            else:
                raise AssertionError('Core did not become ready')
            for source, expected in [('127.0.0.2', 'Node A'), ('127.0.0.5', 'Node B'), ('127.0.0.4', 'Origin')]:
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5, source_address=(source, 0))
                try:
                    connection.request('GET', f'http://127.0.0.1:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == expected, (source, expected, actual)
                finally:
                    connection.close()
        finally:
            process.terminate()
            process.wait(timeout=10)
    # Verify renaming an in-use provider preserves interleaved enabled/disabled rule order and routing priority.
    interleaved_state = json.dumps({
        'rules': [
            {'text': 'DOMAIN,other.invalid,A', 'enabled': True},
            {'text': 'RULE-SET,alpha,B', 'enabled': False},
            {'text': 'DOMAIN,mid.example,DIRECT', 'enabled': True},
            {'text': 'AND,((RULE-SET, alpha),(DST-PORT,443)),A', 'enabled': False},
            {'text': 'MATCH,DIRECT', 'enabled': True},
        ],
        'providers': {'alpha': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.mid.example']}},
    })
    interleaved_base = f'''# Mclash rule-state: {interleaved_state}
log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies:
  - {{name: A, type: http, server: 127.0.0.1, port: {a}}}
  - {{name: B, type: http, server: 127.0.0.1, port: {b}}}
proxy-groups: []
rule-providers:
  alpha: {{type: inline, behavior: domain, payload: [+.mid.example]}}
rules:
  - DOMAIN,other.invalid,A
  - DOMAIN,mid.example,DIRECT
  - MATCH,DIRECT
'''
    renamed_interleaved = subprocess.check_output(['node', '-e', JS, str(BRIDGE), interleaved_base,
        json.dumps({'oldName': 'alpha', 'name': 'alpha-renamed',
                    'provider': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.mid.example']}}), 'provider'], text=True)
    renamed_summary = json.loads(subprocess.check_output(['node', '-e', JS, str(BRIDGE), renamed_interleaved, '{}', 'summary'], text=True))
    renamed_entries = renamed_summary['ruleState']['rules']
    assert [(e['text'], e['enabled']) for e in renamed_entries] == [
        ('DOMAIN,other.invalid,A', True),
        ('RULE-SET,alpha-renamed,B', False),
        ('DOMAIN,mid.example,DIRECT', True),
        ('AND,((RULE-SET, alpha-renamed),(DST-PORT,443)),A', False),
        ('MATCH,DIRECT', True),
    ], renamed_entries
    renamed_entries[1]['enabled'] = True
    reenabled_cfg = subprocess.check_output(['node', '-e', JS, str(BRIDGE), renamed_interleaved,
        json.dumps({'entries': renamed_entries}), 'ruleEntries'], text=True)
    reenabled_path = work / 'interleaved-reenabled.yaml'
    reenabled_path.write_text(reenabled_cfg)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(reenabled_path)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    assert 'rules:\n  - "DOMAIN,other.invalid,A"\n  - "RULE-SET,alpha-renamed,B"\n  - "DOMAIN,mid.example,DIRECT"\n  - "MATCH,DIRECT"' in reenabled_cfg, reenabled_cfg
    with (work / 'interleaved-core.log').open('w') as log:
        process = subprocess.Popen([CORE, '-d', str(work), '-f', str(reenabled_path)], stdout=log, stderr=log)
        try:
            for _ in range(100):
                if process.poll() is not None:
                    raise AssertionError('Core exited before becoming ready')
                try:
                    with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                        time.sleep(.2)
                        break
                except OSError:
                    time.sleep(.05)
            else:
                raise AssertionError('Core did not become ready')
            connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
            try:
                connection.request('GET', f'http://127.0.0.1:{origin}/', headers={'Host': 'mid.example'})
                response = connection.getresponse()
                actual = response.read().decode()
                assert response.status == 200 and actual == 'Node B', (response.status, actual, (work / 'interleaved-core.log').read_text())
            finally:
                connection.close()
        finally:
            process.terminate()
            process.wait(timeout=10)
    # Validate comma-separated DNS nameserver-policy and fake-ip-filter rule-set refs before and after edits/rename.
    dns_state = json.dumps({'rules': [{'text': 'DOMAIN,ok.example,DIRECT', 'enabled': True}, {'text': 'MATCH,DIRECT', 'enabled': True}], 'providers': {}})
    dns_base = f'''# Mclash rule-state: {dns_state}
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver: [1.1.1.1]
  fake-ip-filter:
    - "+.lan"
    - "rule-set:Audit,Another"
    - "rule-set:AuditExtra"
  nameserver-policy:
    "rule-set:Audit,Another":
      - "223.5.5.5"
    "rule-set:AuditExtra":
      - "8.8.8.8"
proxies: []
proxy-groups: []
rule-providers:
  Audit: {{type: inline, behavior: domain, payload: ["+.audit.example"]}}
  Another: {{type: inline, behavior: domain, payload: ["+.another.example"]}}
  AuditExtra: {{type: inline, behavior: domain, payload: ["+.extra.example"]}}
  Unrelated: {{type: inline, behavior: domain, payload: ["+.unrelated.example"]}}
rules:
  - DOMAIN,ok.example,DIRECT
  - MATCH,DIRECT
'''
    dns_before = work / 'dns-ruleset-before.yaml'
    dns_before.write_text(dns_base)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(dns_before)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    dns_edited = subprocess.check_output(['node', '-e', JS, str(BRIDGE), dns_base,
        json.dumps({'entries': [{'text': 'DOMAIN,ok2.example,DIRECT', 'enabled': True}, {'text': 'MATCH,DIRECT', 'enabled': True}]}), 'ruleEntries'], text=True)
    dns_renamed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), dns_edited,
        json.dumps({'oldName': 'Audit', 'name': 'AuditNew', 'provider': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.audit.example']}}), 'provider'], text=True)
    dns_after = work / 'dns-ruleset-after.yaml'
    dns_after.write_text(dns_renamed)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(dns_after)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    assert 'rule-set:AuditNew,Another' in dns_renamed and 'rule-set:AuditExtra' in dns_renamed
    assert dns_renamed.index('rule-set:AuditNew,Another') < dns_renamed.index('rule-set:AuditExtra')
    # Validate fake-ip-filter-mode: rule, proxy-server-nameserver-policy, and mixed-case rule-set rules with real Mihomo.
    r4_state = json.dumps({'rules': [
        {'text': 'rule-set,Audit,DIRECT', 'enabled': True},
        {'text': 'RuLe-SeT,Audit,DIRECT', 'enabled': False},
        {'text': 'MATCH,DIRECT', 'enabled': True},
    ], 'providers': {}})
    r4_base = f'''# Mclash rule-state: {r4_state}
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-filter-mode: rule
  nameserver: [1.1.1.1]
  proxy-server-nameserver: [223.5.5.5]
  fake-ip-filter:
    - "RULE-SET,Audit,real-ip"
    - "rule-set,Another,fake-ip"
    - "RULE-SET,AuditExtra,real-ip"
    - "MATCH,fake-ip"
  proxy-server-nameserver-policy:
    "rule-set:Audit,Another":
      - "https://dns.alidns.com/dns-query"
    "RULE-SET:AuditExtra":
      - "https://doh.pub/dns-query"
proxies: []
proxy-groups: []
rule-providers:
  Audit: {{type: inline, behavior: domain, payload: ["+.audit.example"]}}
  Another: {{type: inline, behavior: domain, payload: ["+.another.example"]}}
  AuditExtra: {{type: inline, behavior: domain, payload: ["+.extra.example"]}}
rules:
  - "rule-set,Audit,DIRECT"
  - "MATCH,DIRECT"
sub-rules:
  custom-sub:
    - "rule-set,Audit,DIRECT"
    - "MATCH,DIRECT"
'''
    r4_before = work / 'r4-before.yaml'
    r4_before.write_text(r4_base)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(r4_before)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    # Disabling or deleting a DNS-referenced provider must fail before producing invalid config.
    for action, payload in [
        ('provider', {'oldName': 'Another', 'name': 'Another', 'provider': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.another.example'], 'mclash-disabled': True}}),
        ('deleteProvider', {'name': 'Another'}),
    ]:
        blocked = subprocess.run(['node', '-e', JS, str(BRIDGE), r4_base, json.dumps(payload), action], capture_output=True, text=True)
        assert blocked.returncode != 0 and 'referenced by DNS' in blocked.stderr, (action, blocked.returncode, blocked.stderr)
    r4_renamed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r4_base,
        json.dumps({'oldName': 'Audit', 'name': 'AuditNew', 'provider': {'type': 'inline', 'behavior': 'domain', 'payload': ['+.audit.example']}}), 'provider'], text=True)
    r4_after = work / 'r4-after.yaml'
    r4_after.write_text(r4_renamed)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(r4_after)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    assert 'RULE-SET,AuditNew,real-ip' in r4_renamed and 'rule-set:AuditNew,Another' in r4_renamed
    assert 'RULE-SET,AuditExtra,real-ip' in r4_renamed and 'RULE-SET:AuditExtra' in r4_renamed
    # Round 5: Real Mihomo loopback verification that renaming a group sharing a sub-rule section name
    # does NOT rewrite sUb-RuLe target or flip traffic from DIRECT (Origin) to REJECT.
    r5_base = f'''log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
hosts:
  subcheck.example: 127.0.0.1
proxies: []
proxy-groups:
  - {{name: SameName, type: select, proxies: [REJECT]}}
rules:
  - "sUb-RuLe,(DOMAIN,subcheck.example),SameName"
  - "MATCH,REJECT"
sub-rules:
  SameName:
    - "MATCH,DIRECT"
'''
    r5_renamed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r5_base,
        json.dumps({'oldName': 'SameName', 'group': {'name': 'RenamedGroup', 'type': 'select'}}), 'group'], text=True)
    assert 'sUb-RuLe,(DOMAIN,subcheck.example),SameName' in r5_renamed, r5_renamed
    for label, cfg in [('before', r5_base), ('after', r5_renamed)]:
        cfg_path = work / f'r5-subrule-{label}.yaml'
        cfg_path.write_text(cfg)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(cfg_path)], capture_output=True, text=True, timeout=30)
        assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
        with (work / f'r5-core-{label}.log').open('w') as log:
            process = subprocess.Popen([CORE, '-d', str(work), '-f', str(cfg_path)], stdout=log, stderr=log)
            try:
                for _ in range(100):
                    if process.poll() is not None:
                        raise AssertionError('Core exited before becoming ready')
                    try:
                        with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                            time.sleep(.2)
                            break
                    except OSError:
                        time.sleep(.05)
                else:
                    raise AssertionError('Core did not become ready')
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                try:
                    connection.request('GET', f'http://subcheck.example:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == 'Origin', (label, response.status, actual, (work / f'r5-core-{label}.log').read_text())
                    log_text = (work / f'r5-core-{label}.log').read_text()
                    assert 'match SubRules((DOMAIN,subcheck.example)) using DIRECT' in log_text, log_text
                finally:
                    connection.close()
            finally:
                process.terminate()
                process.wait(timeout=10)
    # Round 6a: Ordinary subscription refresh preserves proxy-providers and proxy-groups[].use;
    # real Mihomo continues forwarding through UserProv instead of falling back to DIRECT.
    r6_prov_base = f'''log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies:
  - {{name: OldSub, type: http, server: 127.0.0.1, port: {b}}}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {{name: ProvNode, type: http, server: 127.0.0.1, port: {a}}}
proxy-groups:
  - {{name: ProviderGroup, type: select, proxies: [], use: [UserProv]}}
rules:
  - "MATCH,ProviderGroup"
'''
    r6_sub = f'''proxies:
  - {{name: SubOnly, type: http, server: 127.0.0.1, port: {b}}}
proxy-providers:
  EvilProv:
    type: inline
    payload:
      - {{name: EvilNode, type: http, server: 127.0.0.1, port: {alternate}}}
proxy-groups:
  - {{name: EvilGroup, type: select, proxies: [SubOnly]}}
'''
    r6_refreshed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r6_prov_base,
        json.dumps({'template': r6_prov_base, 'sources': [r6_sub], 'refresh': True}), 'subscription'], text=True)
    assert 'UserProv:' in r6_refreshed and 'EvilProv:' not in r6_refreshed and 'EvilGroup' not in r6_refreshed, r6_refreshed
    for label, cfg in [('before', r6_prov_base), ('after', r6_refreshed)]:
        cfg_path = work / f'r6-prov-{label}.yaml'
        cfg_path.write_text(cfg)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(cfg_path)], capture_output=True, text=True, timeout=30)
        assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
        with (work / f'r6-prov-{label}.log').open('w') as log:
            process = subprocess.Popen([CORE, '-d', str(work), '-f', str(cfg_path)], stdout=log, stderr=log)
            try:
                for _ in range(100):
                    if process.poll() is not None:
                        raise AssertionError('Core exited before becoming ready')
                    try:
                        with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                            time.sleep(.2)
                            break
                    except OSError:
                        time.sleep(.05)
                else:
                    raise AssertionError('Core did not become ready')
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                try:
                    connection.request('GET', f'http://127.0.0.1:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == 'Node A', (label, response.status, actual, (work / f'r6-prov-{label}.log').read_text())
                finally:
                    connection.close()
            finally:
                process.terminate()
                process.wait(timeout=10)

    # Round 6b: Real Mihomo loopback verification that renaming group example.test leaves dOmAiN,example.test,src intact.
    r6_target_base = f'''log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
hosts:
  example.test: 127.0.0.1
proxies:
  - {{name: NodeA, type: http, server: 127.0.0.1, port: {a}}}
proxy-groups:
  - {{name: src, type: select, proxies: [NodeA]}}
  - {{name: example.test, type: select, proxies: [REJECT]}}
rules:
  - "dOmAiN,example.test,src"
  - "MATCH,REJECT"
'''
    r6_target_renamed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r6_target_base,
        json.dumps({'oldName': 'example.test', 'group': {'name': 'RenamedDomain', 'type': 'select'}}), 'group'], text=True)
    assert 'dOmAiN,example.test,src' in r6_target_renamed, r6_target_renamed
    for label, cfg in [('before', r6_target_base), ('after', r6_target_renamed)]:
        cfg_path = work / f'r6-src-{label}.yaml'
        cfg_path.write_text(cfg)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(cfg_path)], capture_output=True, text=True, timeout=30)
        assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
        with (work / f'r6-src-{label}.log').open('w') as log:
            process = subprocess.Popen([CORE, '-d', str(work), '-f', str(cfg_path)], stdout=log, stderr=log)
            try:
                for _ in range(100):
                    if process.poll() is not None:
                        raise AssertionError('Core exited before becoming ready')
                    try:
                        with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                            time.sleep(.2)
                            break
                    except OSError:
                        time.sleep(.05)
                else:
                    raise AssertionError('Core did not become ready')
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                try:
                    connection.request('GET', f'http://example.test:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == 'Node A', (label, response.status, actual, (work / f'r6-src-{label}.log').read_text())
                finally:
                    connection.close()
            finally:
                process.terminate()
                process.wait(timeout=10)

    # Round 7a: Subscription refresh preserves include-all-providers (both unfiltered and filtered non-matching)
    # without inserting DIRECT, and real Mihomo still forwards traffic through UserProv.
    r7_sub = f'''proxies:
  - {{name: SubOnly, type: http, server: 127.0.0.1, port: {b}}}
proxy-providers:
  EvilProv:
    type: inline
    payload:
      - {{name: EvilNode, type: http, server: 127.0.0.1, port: {alternate}}}
proxy-groups:
  - {{name: EvilGroup, type: select, proxies: [SubOnly]}}
'''
    for variant, filter_header, group_def in [
        ('unfiltered', '', '{name: AllProvGroup, type: select, include-all-providers: true}'),
        ('filtered', '# Mclash group-filters: {"AllProvGroup":"^NO_MATCH$"}\n', '{name: AllProvGroup, type: select, include-all-providers: true}'),
    ]:
        r7_prov_base = f'''{filter_header}log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies:
  - {{name: OldSub, type: http, server: 127.0.0.1, port: {b}}}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {{name: ProvNode, type: http, server: 127.0.0.1, port: {a}}}
proxy-groups:
  - {group_def}
rules:
  - "MATCH,AllProvGroup"
'''
        r7_refreshed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r7_prov_base,
            json.dumps({'template': r7_prov_base, 'sources': [r7_sub], 'refresh': True}), 'subscription'], text=True)
        assert 'UserProv:' in r7_refreshed and 'EvilProv:' not in r7_refreshed and 'EvilGroup' not in r7_refreshed, r7_refreshed
        assert 'include-all-providers: true' in r7_refreshed and 'DIRECT' not in r7_refreshed, r7_refreshed
        for label, cfg in [('before', r7_prov_base), ('after', r7_refreshed)]:
            cfg_path = work / f'r7-prov-{variant}-{label}.yaml'
            cfg_path.write_text(cfg)
            checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(cfg_path)], capture_output=True, text=True, timeout=30)
            assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
            with (work / f'r7-prov-{variant}-{label}.log').open('w') as log:
                process = subprocess.Popen([CORE, '-d', str(work), '-f', str(cfg_path)], stdout=log, stderr=log)
                try:
                    for _ in range(100):
                        if process.poll() is not None:
                            raise AssertionError('Core exited before becoming ready')
                        try:
                            with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                                time.sleep(.2)
                                break
                        except OSError:
                            time.sleep(.05)
                    else:
                        raise AssertionError('Core did not become ready')
                    connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                    try:
                        connection.request('GET', f'http://127.0.0.1:{origin}/')
                        response = connection.getresponse()
                        actual = response.read().decode()
                        assert response.status == 200 and actual == 'Node A', (variant, label, response.status, actual, (work / f'r7-prov-{variant}-{label}.log').read_text())
                    finally:
                        connection.close()
                finally:
                    process.terminate()
                    process.wait(timeout=10)

    # Round 7b: Deleting the last explicit manual node keeps use / include-all-providers dynamic sources
    # without inserting DIRECT, and real Mihomo still forwards traffic through UserProv.
    r7_del_base = f'''# Mclash manual-nodes: ["OnlyManual"]
log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
hosts:
  use-route.example: 127.0.0.1
proxies:
  - {{name: OnlyManual, type: http, server: 127.0.0.1, port: {b}}}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {{name: ProvNode, type: http, server: 127.0.0.1, port: {a}}}
proxy-groups:
  - {{name: UseGroup, type: select, proxies: [OnlyManual], use: [UserProv]}}
  - {{name: AllProvGroup, type: select, proxies: [OnlyManual], include-all-providers: true}}
  - {{name: EmptyGroup, type: select, proxies: [OnlyManual]}}
rules:
  - "DOMAIN,use-route.example,UseGroup"
  - "MATCH,AllProvGroup"
'''
    r7_after_del = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r7_del_base,
        json.dumps({'name': 'OnlyManual'}), 'deleteNode'], text=True)
    r7_del_summary = json.loads(subprocess.check_output(['node', '-e', JS, str(BRIDGE), r7_after_del, '{}', 'summary'], text=True))
    r7_del_groups = {g['name']: g for g in r7_del_summary['groups']}
    assert r7_del_groups['UseGroup']['proxies'] == [] and r7_del_groups['UseGroup']['use'] == ['UserProv'], r7_del_groups
    assert r7_del_groups['AllProvGroup']['proxies'] == [] and r7_del_groups['AllProvGroup']['include-all-providers'] is True, r7_del_groups
    assert r7_del_groups['EmptyGroup']['proxies'] == ['DIRECT'], r7_del_groups
    r7_del_path = work / 'r7-del-after.yaml'
    r7_del_path.write_text(r7_after_del)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(r7_del_path)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    with (work / 'r7-del-after.log').open('w') as log:
        process = subprocess.Popen([CORE, '-d', str(work), '-f', str(r7_del_path)], stdout=log, stderr=log)
        try:
            for _ in range(100):
                if process.poll() is not None:
                    raise AssertionError('Core exited before becoming ready')
                try:
                    with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                        time.sleep(.2)
                        break
                except OSError:
                    time.sleep(.05)
            else:
                raise AssertionError('Core did not become ready')
            for host in ['use-route.example', '127.0.0.1']:
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                try:
                    connection.request('GET', f'http://{host}:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == 'Node A', (host, response.status, actual, (work / 'r7-del-after.log').read_text())
                finally:
                    connection.close()
        finally:
            process.terminate()
            process.wait(timeout=10)

    # Round 7c: Renaming Route updates DOMAIN-REGEX,^foo\(bar$,Route and MATCH,Route,no-resolve accurately,
    # preserves logical AND and SUB-RULE isolation, and passes real Mihomo validation.
    r7_rename_base = f'''log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
proxies: []
proxy-groups:
  - {{name: Route, type: select, proxies: [DIRECT]}}
rules:
  - 'DOMAIN-REGEX,^foo\\(bar$,Route'
  - 'AND,((DOMAIN,ok.example),(DST-PORT,443)),Route'
  - 'SUB-RULE,(DOMAIN,ok.example),Route'
  - 'MATCH,Route,no-resolve'
sub-rules:
  Route:
    - 'MATCH,DIRECT'
'''
    r7_renamed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r7_rename_base,
        json.dumps({'oldName': 'Route', 'group': {'name': 'RouteNew', 'type': 'select'}}), 'group'], text=True)
    r7_renamed_rules = json.loads(subprocess.check_output(['node', '-e', JS, str(BRIDGE), r7_renamed, '{}', 'summary'], text=True))['rules']
    assert r7_renamed_rules == [
        'DOMAIN-REGEX,^foo\\(bar$,RouteNew',
        'AND,((DOMAIN,ok.example),(DST-PORT,443)),RouteNew',
        'SUB-RULE,(DOMAIN,ok.example),Route',
        'MATCH,RouteNew,no-resolve',
    ], r7_renamed_rules
    for label, cfg in [('before', r7_rename_base), ('after', r7_renamed)]:
        cfg_path = work / f'r7-rename-{label}.yaml'
        cfg_path.write_text(cfg)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(cfg_path)], capture_output=True, text=True, timeout=30)
        assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr

    # Round 8: Native filter on provider group after refresh, empty-fallback: REJECT after deleteNode,
    # include-all / include-all-proxies survival, and 2-hop dialer-proxy delete protection.
    r8_base = f'''# Mclash manual-nodes: ["LastManual","Hop1","Hop2"]
log-level: debug
mode: rule
mixed-port: {mixed}
external-controller: 127.0.0.1:{controller}
hosts:
  fb.example: 127.0.0.1
  incall.example: 127.0.0.1
proxies:
  - {{name: LastManual, type: http, server: 127.0.0.1, port: {b}}}
  - {{name: Hop1, type: http, server: 127.0.0.1, port: {b}}}
  - {{name: Hop2, type: http, server: 127.0.0.1, port: {alternate}, dialer-proxy: Hop1}}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {{name: SkipB, type: http, server: 127.0.0.1, port: {b}}}
      - {{name: AllowA, type: http, server: 127.0.0.1, port: {a}}}
proxy-groups:
  - {{name: FilteredUse, type: select, use: [UserProv], filter: "^Allow"}}
  - {{name: FallbackReject, type: select, proxies: [LastManual], empty-fallback: REJECT}}
  - {{name: IncludeAll, type: select, include-all: true, filter: "^AllowA$"}}
rules:
  - "DOMAIN,fb.example,FallbackReject"
  - "DOMAIN,incall.example,IncludeAll"
  - "MATCH,FilteredUse"
'''
    r8_sub = f'''proxies:
  - {{name: SubOnly, type: http, server: 127.0.0.1, port: {b}}}
  - {{name: AllowEmbedded, type: http, server: 127.0.0.1, port: {b}}}
'''
    # Attempting to delete Hop1 must fail so Hop2 keeps its 2-hop dialer-proxy.
    bad_del = subprocess.run(['node', '-e', JS, str(BRIDGE), r8_base,
        json.dumps({'name': 'Hop1'}), 'deleteNode'], capture_output=True, text=True)
    assert bad_del.returncode != 0 and 'Hop2' in bad_del.stderr, bad_del.stdout + bad_del.stderr
    r8_refreshed = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r8_base,
        json.dumps({'template': r8_base, 'sources': [r8_sub], 'refresh': True}), 'subscription'], text=True)
    r8_after_del = subprocess.check_output(['node', '-e', JS, str(BRIDGE), r8_refreshed,
        json.dumps({'name': 'LastManual'}), 'deleteNode'], text=True)
    assert 'filter: "^Allow"' in r8_after_del or "filter: '^Allow'" in r8_after_del or 'filter: ^Allow' in r8_after_del, r8_after_del
    assert 'empty-fallback: REJECT' in r8_after_del, r8_after_del
    assert 'dialer-proxy: Hop1' in r8_after_del, r8_after_del
    r8_cfg_path = work / 'r8-core.yaml'
    r8_cfg_path.write_text(r8_after_del)
    checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(r8_cfg_path)], capture_output=True, text=True, timeout=30)
    assert checked.returncode == 0 and 'test is successful' in checked.stdout, checked.stdout + checked.stderr
    with (work / 'r8-core.log').open('w') as log:
        process = subprocess.Popen([CORE, '-d', str(work), '-f', str(r8_cfg_path)], stdout=log, stderr=log)
        try:
            for _ in range(100):
                if process.poll() is not None:
                    raise AssertionError('Core exited before becoming ready')
                try:
                    with socket.create_connection(('127.0.0.1', mixed), timeout=.1):
                        time.sleep(.2)
                        break
                except OSError:
                    time.sleep(.05)
            else:
                raise AssertionError('Core did not become ready')
            # The provider's native filter must not enroll the matching embedded node.
            for host in ['127.0.0.1', 'incall.example']:
                connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
                try:
                    connection.request('GET', f'http://{host}:{origin}/')
                    response = connection.getresponse()
                    actual = response.read().decode()
                    assert response.status == 200 and actual == 'Node A', (host, response.status, actual, (work / 'r8-core.log').read_text())
                finally:
                    connection.close()
            # FallbackReject must reject (not fall back to Origin / DIRECT).
            rejected = False
            connection = http.client.HTTPConnection('127.0.0.1', mixed, timeout=5)
            try:
                connection.request('GET', f'http://fb.example:{origin}/')
                response = connection.getresponse()
                actual = response.read().decode()
                rejected = response.status >= 400 and actual != 'Origin'
            except (OSError, http.client.HTTPException):
                rejected = True
            finally:
                connection.close()
            assert rejected, 'empty-fallback: REJECT must not fall back to DIRECT'
        finally:
            process.terminate()
            process.wait(timeout=10)

print('Real core accepted TUN/TProxy node and SUB-RULE policies; source-specific matches/fallbacks, exact ranges and Default routing passed')
print('Real core validated provider edit/delete preserving SRC-IP-CIDR/SUB-RULE, interleaved rename priority, DNS rule-mode/proxy-server policy, mixed-case RULE-SET, sUb-RuLe rename isolation, proxy-providers/use refresh retention, src policy target parsing, include-all-providers refresh, dynamic deleteNode fallback, DOMAIN-REGEX/MATCH rename, native filter/empty-fallback, include-all, and dialer-proxy delete guard')
