#!/usr/bin/env python3
"""Validate policy renames with literal/encoded DNS selectors and provider references."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import yaml
from urllib.parse import quote

ROOT=Path(__file__).resolve().parents[2]
CORE=os.environ.get('MCLASH_TEST_CORE')
if not CORE:
    raise SystemExit('Set MCLASH_TEST_CORE for reference validation')
BRIDGE=ROOT/'luci-app-mclash/htdocs/luci-static/resources/mclash/overrides.js'
JS="""global.self=global;const fs=require('fs');
const C=new Function('baseclass',fs.readFileSync(process.argv[1],'utf8'))({extend:m=>function(){Object.assign(this,m)}});
process.stdout.write(new C().call('group',process.argv[2],{oldName:'Route',group:{name:process.argv[3],type:'select'}}));"""
BASE='''proxies: [{name: Target, type: http, server: 127.0.0.1, port: 18080}]
proxy-groups: [{name: Route, type: select, proxies: [Target]}]
rules: ["MATCH,Route"]
dns:
  enable: true
  listen: 127.0.0.1:0
  default-nameserver: [1.1.1.1]
  nameserver: ["https://127.0.0.1:18443/dns-query#Route&h3=true"]
  nameserver-policy: {"Route.example": ["https://127.0.0.1:18443/dns-query#%52oute"]}
rule-providers:
 R: {type: inline, behavior: domain, payload: ["+.example.org"], proxy: Route}
proxy-providers:
 P: {type: inline, payload: [{name: Inline, type: http, server: 127.0.0.1, port: 18081, dialer-proxy: Route}], override: {dialer-proxy: Route}}
listeners: [{name: Inbound, type: mixed, listen: 127.0.0.1, port: 18082, proxy: Route}]
'''
BASE='# Mclash rule-state: '+json.dumps({'rules':[{'text':'MATCH,Route','enabled':True}],'providers':{'Unused':{'type':'http','behavior':'domain','url':'https://rules.example/Route','path':'./Route.yaml','proxy':'Route','mclash-disabled':True}}})+'\n'+BASE
with tempfile.TemporaryDirectory(dir=ROOT/'.build-cache') as temp:
    work=Path(temp)
    for name in ['Next', "Next's group", 'Next & #50%']:
        content=subprocess.check_output(['node','-e',JS,str(BRIDGE),BASE,name],text=True)
        parsed=yaml.safe_load(content)
        assert parsed['rule-providers']['R']['proxy']==name
        assert parsed['proxy-providers']['P']['override']['dialer-proxy']==name
        assert parsed['proxy-providers']['P']['payload'][0]['dialer-proxy']==name
        assert parsed['listeners'][0]['proxy']==name
        assert 'Route.example' in parsed['dns']['nameserver-policy']
        selector=quote(name,safe="~!*'()-._") if any(c in name for c in '&#%+') else name
        assert parsed['dns']['nameserver'][0]=='https://127.0.0.1:18443/dns-query#'+selector+'&h3=true'
        config=work/'config.yaml'
        config.write_text(content)
        result=subprocess.run([CORE,'-t','-d',str(work),'-f',str(config)],capture_output=True,text=True,timeout=30)
        assert result.returncode==0,(name,result.stdout,result.stderr)
print('Real core accepted renamed DNS selectors, providers and listeners, including quoted group names')
