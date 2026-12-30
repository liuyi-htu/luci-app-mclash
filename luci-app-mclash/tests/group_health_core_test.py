#!/usr/bin/env python3
"""Validate generated health-check groups against a real core without starting it."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import shutil

ROOT = Path(__file__).resolve().parents[2]
CORE = os.environ.get('MCLASH_TEST_CORE')
if not CORE:
    raise SystemExit('Group health core test skipped: set MCLASH_TEST_CORE')
BRIDGE = ROOT / 'luci-app-mclash/htdocs/luci-static/resources/mclash/overrides.js'
JS = """global.self=global;const fs=require('node:fs');
const Module=new Function('baseclass',fs.readFileSync(process.argv[1],'utf8'))({extend:m=>function(){Object.assign(this,m)}});
process.stdout.write(new Module().call('group',process.argv[2],Object.assign({group:JSON.parse(process.argv[3])},JSON.parse(process.argv[4]||'{}'))));"""
base = (ROOT / 'luci-app-mclash/root/etc/mclash/config.yaml').read_text()
base = base.replace('/etc/mclash/ruleset/', './ruleset/')
with tempfile.TemporaryDirectory(prefix='group-health-', dir=ROOT / '.build-cache') as temporary:
    work = Path(temporary)
    shutil.copytree(ROOT / 'luci-app-mclash/root/etc/mclash/ruleset', work / 'ruleset')
    for name in ['GeoIP.dat', 'GeoSite.dat']:
        (work / name).symlink_to(ROOT / 'luci-app-mclash/root/etc/mclash' / name)
    count = 0
    for kind in ['select', 'url-test', 'fallback', 'load-balance']:
        for status in ['204', '*', '200/204', '200-299', '']:
            group = dict(name='Health review', type=kind, url='https://www.gstatic.com/generate_204',
                         interval=0 if kind == 'select' else 300, timeout=5000, lazy=True)
            if kind == 'select':
                for key in ['interval', 'timeout', 'lazy']:
                    group.pop(key)
            if status and kind != 'select':
                group['expected-status'] = status
            if kind == 'url-test':
                group['tolerance'] = 50
            strategies = ['consistent-hashing', 'round-robin', 'sticky-sessions'] if kind == 'load-balance' else [None]
            for strategy in strategies:
                if strategy:
                    group['strategy'] = strategy
                content = subprocess.check_output(['node', '-e', JS, str(BRIDGE), base, json.dumps(group)], text=True)
                config = work / 'config.yaml'
                config.write_text(content)
                checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(config)], capture_output=True, text=True, timeout=30)
                assert checked.returncode == 0, (kind, status, strategy, checked.stdout, checked.stderr)
                count += 1
    populated = base.replace('proxies: []', 'proxies: [{name: Sample, type: http, server: 127.0.0.1, port: 18080}]')
    assert populated != base
    for direct, reject in [(False, False), (True, False), (False, True), (True, True)]:
        group = dict(name='Builtin review', type='select')
        options = dict(filter='' if not (direct or reject) else '^missing$', includeDirect=direct, includeReject=reject)
        content = subprocess.check_output(['node', '-e', JS, str(BRIDGE), populated, json.dumps(group), json.dumps(options)], text=True)
        config.write_text(content)
        checked = subprocess.run([CORE, '-t', '-d', str(work), '-f', str(config)], capture_output=True, text=True, timeout=30)
        assert checked.returncode == 0, (direct, reject, checked.stdout, checked.stderr)
        count += 1
print(f'Real core accepted {count} generated group health and built-in policy configurations')
