#!/usr/bin/env python3
"""Validate scoped group chains and all TUN stack configurations offline."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import yaml
import contextlib
import http.client
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import select
import socket
import socketserver
import threading
import time

ROOT = Path(__file__).resolve().parents[2]
CORE = os.environ.get('MCLASH_TEST_CORE')
if not CORE:
    raise SystemExit('Set MCLASH_TEST_CORE for group chain validation')
BRIDGE = ROOT / 'luci-app-mclash/htdocs/luci-static/resources/mclash/overrides.js'
JS = """global.self=global;const fs=require('fs');
const C=new Function('baseclass',fs.readFileSync(process.argv[1],'utf8'))({extend:m=>function(){Object.assign(this,m)}});
const a=new C();let c=process.argv[2];
c=a.call('group',c,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Up'}});
c=a.call('network',c,{mode:'tun',interfaces:['br-lan'],stack:process.argv[3]});process.stdout.write(c);"""
BASE = '''proxies:
 - {name: Up, type: http, server: 127.0.0.1, port: 18081}
 - {name: Target, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
 - {name: Scoped, type: select, proxies: [Target]}
 - {name: Plain, type: select, proxies: [Target]}
rules: ["MATCH,Scoped"]
'''
with tempfile.TemporaryDirectory(dir=ROOT / '.build-cache') as temporary:
    work = Path(temporary)
    for stack in ['mixed', 'system', 'gvisor', 'mips']:
        content = subprocess.check_output(['node', '-e', JS, str(BRIDGE), BASE, stack], text=True)
        data = yaml.safe_load(content)
        nodes = {n['name']: n for n in data['proxies']}
        groups = {g['name']: g for g in data['proxy-groups']}
        assert len(nodes) == 3
        assert 'dialer-proxy' not in nodes['Target']
        assert groups['Plain']['proxies'] == ['Target']
        clone = groups['Scoped']['proxies'][0]
        assert clone != 'Target' and nodes[clone]['dialer-proxy'] == 'Up'
        assert data['tun']['stack'] == stack
        config = work / 'config.yaml'
        config.write_text(content)
        result = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(config)], capture_output=True, text=True, timeout=30)
        assert result.returncode == 0, (stack, result.stdout, result.stderr)
print('Real core accepted scoped group chains with Mixed, System, gVisor and MIPS')

CALL = """global.self=global;const fs=require('fs');
const C=new Function('baseclass',fs.readFileSync(process.argv[1],'utf8'))({extend:m=>function(){Object.assign(this,m)}});
const value=new C().call(process.argv[2],process.argv[3],JSON.parse(process.argv[4]));
process.stdout.write(JSON.stringify(value));"""

def bridge(action, content, payload=None):
    return json.loads(subprocess.check_output(['node','-e',CALL,str(BRIDGE),action,content,json.dumps(payload or {})],text=True))

def free_port():
    with socket.socket() as sock:
        sock.bind(('127.0.0.1',0))
        return sock.getsockname()[1]

class Origin(BaseHTTPRequestHandler):
    def do_GET(self):
        body=self.server.marker.encode()
        self.send_response(200)
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self,*_args):
        pass

class Tunnel(socketserver.StreamRequestHandler):
    def handle(self):
        line=self.rfile.readline().decode().strip()
        if not line:
            return
        method,endpoint,_=line.split(' ',2)
        while self.rfile.readline().strip():
            pass
        assert method=='CONNECT',line
        self.server.events.append(endpoint)
        host,port=endpoint.rsplit(':',1)
        with socket.create_connection((host,int(port)),timeout=5) as target:
            self.connection.sendall(b'HTTP/1.1 200 Connection established\r\n\r\n')
            while True:
                readable,_,_=select.select([self.connection,target],[],[],10)
                if not readable:
                    return
                for peer in readable:
                    data=peer.recv(65536)
                    if not data:
                        return
                    (target if peer is self.connection else self.connection).sendall(data)

class Proxy(socketserver.ThreadingTCPServer):
    allow_reuse_address=True
    daemon_threads=True

with contextlib.ExitStack() as cleanup:
    servers=[]
    for cls,handler in [(Proxy,Tunnel),(Proxy,Tunnel),(ThreadingHTTPServer,Origin),(ThreadingHTTPServer,Origin)]:
        server=cls(('127.0.0.1',0),handler)
        server.events=[]
        server.marker='origin-'+str(len(servers))
        cleanup.callback(server.server_close)
        cleanup.callback(server.shutdown)
        threading.Thread(target=server.serve_forever,daemon=True).start()
        servers.append(server)
    up,target,scoped_origin,plain_origin=servers
    mixed=free_port()
    base=BASE.replace('port: 18081','port: '+str(up.server_address[1])).replace('port: 18082','port: '+str(target.server_address[1]))
    base=base.replace('rules: ["MATCH,Scoped"]','rules: ["DST-PORT,%s,Scoped", "MATCH,Plain"]' % scoped_origin.server_port)
    base+='mixed-port: %s\nlog-level: error\n' % mixed
    base=base.replace(' - {name: Plain,',' - {name: Upstream, type: select, proxies: [Up]}\n - {name: Plain,')
    work=Path(cleanup.enter_context(tempfile.TemporaryDirectory(dir=ROOT/'.build-cache')))
    cases=[]
    for upstream in ['Up','Upstream']:
        chained=bridge('group',base,{'oldName':'Scoped','group':{'name':'Scoped','type':'select','mclash-chain-upstream':upstream}})
        refreshed=bridge('subscription',chained,{'template':base,'sources':[base],'refresh':True})
        assert bridge('summary',refreshed)['groups'][0]['mclash-chain-upstream']==upstream
        assert len(yaml.safe_load(refreshed)['proxies'])==3
        cases.append((upstream,refreshed,True))
        cleared=bridge('group',refreshed,{'oldName':'Scoped','group':{'name':'Scoped','type':'select'}})
        assert 'group-chain-state:' not in cleared
        cases.append((upstream+' disabled',cleared,False))
    legacy=bridge('chain',base,{'id':'1','prepend':True,'selected':['Up'],'targets':['Target']})
    assert bridge('summary',legacy)['chains']['1']['front']==['Up']
    legacy=bridge('subscription',legacy,{'template':base,'sources':[base],'refresh':True})
    assert bridge('summary',legacy)['chains']['1']['front']==['Up']
    cases.append(('legacy',legacy,True))
    for label,content,chained in cases:
        config=work/'config.yaml'
        config.write_text(content)
        log=open(work/'core.log','w+')
        process=subprocess.Popen([CORE,'-d',str(work),'-f',str(config)],stdout=log,stderr=log)
        try:
            for _ in range(100):
                assert process.poll() is None,label
                try:
                    with socket.create_connection(('127.0.0.1',mixed),timeout=.1):
                        break
                except OSError:
                    time.sleep(.05)
            else:
                raise AssertionError('Core not ready: '+label)
            for origin,is_scoped in [(scoped_origin,True),(plain_origin,False)]:
                before_up=len(up.events)
                before_target=len(target.events)
                connection=http.client.HTTPConnection('127.0.0.1',mixed,timeout=5)
                try:
                    connection.request('GET','http://127.0.0.1:%s/test' % origin.server_port,headers={'Connection':'close'})
                    response=connection.getresponse()
                    body=response.read().decode()
                    assert response.status==200 and body==origin.marker,(label,response.status,body)
                finally:
                    connection.close()
                expected_hop=chained and (is_scoped or label=='legacy')
                assert (len(up.events)>before_up)==expected_hop,(label,is_scoped,up.events)
                assert len(target.events)>before_target,(label,is_scoped,target.events)
                if expected_hop:
                    assert '127.0.0.1:%s' % target.server_address[1] in up.events[before_up:]
        finally:
            process.terminate()
            process.wait(timeout=10)
            log.close()
print('Local double-hop routing passed: upstream node/group, refresh retention, disable and legacy compatibility; plain group stayed isolated')
