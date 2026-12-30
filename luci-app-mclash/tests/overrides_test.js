'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
global.self = global;
const source = fs.readFileSync(__dirname + '/../htdocs/luci-static/resources/mclash/overrides.js', 'utf8');
const CoreClass = new Function('baseclass', source)({extend: members => function() { Object.assign(this, members); }});
assert.equal(typeof CoreClass, 'function', 'LuCI modules must export a constructor');
const api = new CoreClass();
const dnsBase='# keep comment\nmixed-port: 7890\ndns:\n  enable: true\n  nameserver: [1.1.1.1]\nrules: [MATCH,DIRECT]\n';
const dnsChanged=api.call('dns',dnsBase,{yaml:'enable: false\nnameserver: [https://dns.example/dns-query]\nnameserver-policy:\n  "+.example.org": [8.8.8.8]\n'});
assert.match(dnsChanged,/# keep comment/);
assert.match(dnsChanged,/mixed-port: 7890/);
assert.match(api.call('summary',dnsChanged).dnsYaml,/nameserver-policy/);
assert.doesNotMatch(api.call('summary',dnsChanged).dnsYaml,/enable:|listen:|ipv6:/);
assert.match(dnsChanged,/enable: true/);
const protectedDNS=api.call('dns',dnsBase.replace('  enable: true','  enable: true\n  listen: "[::]:1053"\n  ipv6: true'),{yaml:'nameserver: [8.8.8.8]\nenable: false\nlisten: 127.0.0.1:53\nipv6: false\n'});
assert.match(protectedDNS,/enable: true/);
assert.match(protectedDNS,/\[::\]:1053/);
assert.match(protectedDNS,/ipv6: true/);
assert.throws(()=>api.call('dns',dnsBase,{yaml:'[1, 2]'}),/DNS/);
assert.throws(()=>api.call('dns',dnsBase,{yaml:'enable: ['}));
let config = `proxies:
  - {name: Shanghai-ws, type: vmess, server: a.example, port: 443, uuid: 00000000-0000-4000-8000-000000000001, network: ws, ws-opts: {headers: {host: old.example, X-Test: keep}}, tls: true}
  - {name: KR-http, type: vmess, server: b.example, port: 80, uuid: 00000000-0000-4000-8000-000000000002, network: http, http-opts: {headers: {HOST: old.example}}}
  - {name: KR-vless, type: vless, server: c.example, port: 443, uuid: 00000000-0000-4000-8000-000000000003, network: ws, ws-opts: {headers: {Host: unchanged.example}}, tls: true}
proxy-groups:
  - {name: 🚀 Domestic, type: select, proxies: [DIRECT, Shanghai-ws]}
  - {name: 🌍 Foreign, type: select, proxies: [KR-http, KR-vless]}
  - {name: custom, type: select, proxies: [DIRECT]}
rule-providers:
  example: {type: inline, behavior: domain, payload: [+.example.org]}
rules:
  - RULE-SET,example,custom
  - MATCH,DIRECT
sub-rules:
  extra:
    - RULE-SET,example,custom
`;
const base = config;
const call = (op, args) => config = api.call(op, config, args);
call('host', {host: 'override.example:80'});
assert.match(config, /X-Test: keep/);
assert.match(config, /unchanged.example/);
assert.match(config, /server: a.example/);
assert.match(config, /Host: override.example:80/);
assert.throws(() => api.call('host', config, {host: 'https://invalid.example/path'}));
call('group', {oldName: 'custom', group: {name: 'custom-renamed', type: 'select'}, filter: '(?i)kr', includeDirect: false});
assert.ok(api.call('summary', config).groups.find(g => g.name === 'custom-renamed').proxies.length === 2);
assert.equal((config.match(/RULE-SET,example,custom-renamed/g) || []).length, 2);
assert.throws(() => api.call('deleteGroup', config, {name: '🚀 Domestic'}));
assert.throws(() => api.call('deleteGroup', config, {name: 'custom-renamed'}));
assert.throws(() => api.call('group', config, {oldName: 'custom-renamed', group: {name: 'custom-renamed', type: 'select'}, filter: '^absent$', includeDirect: false}));
call('provider', {oldName: 'example', name: 'renamed-set', provider: {type: 'inline', behavior: 'domain', payload: ['+.new.example']}});
assert.equal((config.match(/RULE-SET,renamed-set,custom-renamed/g) || []).length, 2);
assert.throws(() => api.call('deleteProvider', config, {name: 'renamed-set'}));
assert.throws(() => api.call('provider', config, {name: 'bad', provider: {type: 'http', behavior: 'classical', format: 'mrs', url: 'https://example.org/rules'}}));
call('addNode', {link: 'vless://00000000-0000-4000-8000-000000000004@manual.example:443?security=tls&type=ws&host=manual-host.example#manual'});
assert.equal(api.call('summary', config).manualNodes[0], 'manual');
call('chain', {id: '1', prepend: true, selected: ['Shanghai-ws', 'KR-http'], targets: ['KR-vless']});
assert.deepEqual(api.call('summary', config).chains['1'].front, ['Shanghai-ws', 'KR-http']);
assert.match(config, /dialer-proxy: KR-http/);
assert.throws(() => api.call('chain', config, {id: '2', prepend: true, selected: ['KR-vless'], targets: ['KR-vless']}));
call('rules', {rules: ['DOMAIN,example.org,custom-renamed', 'MATCH,DIRECT']});
assert.deepEqual(api.call('summary', config).rules, ['DOMAIN,example.org,custom-renamed', 'MATCH,DIRECT']);
assert.throws(() => api.call('rules', config, {rules: ['MATCH,missing-policy']}));
const subscription = base.replace('a.example', 'updated.example');
call('subscription', {template: base, sources: [subscription], refresh: true});
const s = api.call('summary', config);
assert.ok(s.manualNodes.includes('manual'));
assert.equal(s.host, 'override.example:80');
assert.ok(s.chains['1']);
assert.equal(s.filters['custom-renamed'], '(?i)kr');
assert.ok(s.providers['renamed-set']);
assert.deepEqual(s.rules, ['DOMAIN,example.org,custom-renamed', 'MATCH,DIRECT']);
assert.match(config, /updated.example/);
assert.match(config, /manual-host.example/);
for (const emptyHost of ['', '   \n\t']) {
 const cleared=api.call('host',config,{host:emptyHost});
 assert.equal(api.call('summary',cleared).host,'');
 assert.doesNotMatch(cleared,/# Mclash HTTP\/WS Host:|Host: override.example:80|host: old.example|HOST: old.example/);
 assert.match(cleared,/X-Test: keep/);
 assert.match(cleared,/unchanged.example/,'other protocols retain their Host');
 assert.match(cleared,/manual-host.example/,'manual VLESS Host remains unchanged');
 assert.match(cleared,/server: updated.example/);
 assert.equal(api.call('host',cleared,{host:''}),cleared,'clearing is repeatable');
 const refreshed=api.call('subscription',cleared,{template:base,sources:[subscription],refresh:true});
 assert.equal(api.call('summary',refreshed).host,'');
 assert.doesNotMatch(refreshed,/override.example:80/,'cleared override is not reapplied on refresh');
}
call('deleteNode', {name: 'manual'});
assert.ok(!api.call('summary', config).nodes.includes('manual'));
assert.throws(() => api.call('subscription', config, {template: base, sources: ['proxy-providers: {}'], refresh: true}));
console.log('Six override features and subscription retention checks passed');
const network = {access: [], lan: true, mode: 'tun', interfaces: ['br-lan', 'br-guest'], router: false, ipv6: true, stack: 'gvisor'};
call('network', network);
assert.deepEqual(api.call('summary', config).network, network);
assert.match(config, /auto-route: false/);
assert.match(config, /auto-redirect: false/);
assert.match(config, /routing-mark: 359/);
assert.match(config, /inet6-address/);
assert.match(config, /\[::\]:1053/);
call('subscription', {template: base, sources: [subscription], refresh: true});
assert.deepEqual(api.call('summary', config).network, network);
assert.match(config, /device: Mclash/);
call('network', {...network, mode: 'tproxy', ipv6: false});
assert.match(config, /tproxy-port: 7893/);
assert.match(config, /enable: false/);
assert.throws(() => api.call('network', config, {...network, interfaces: ['br-lan"; drop']}));
assert.throws(() => api.call('network', config, {...network, interfaces: ['lo']}));
assert.throws(() => api.call('network', config, {...network, ipv6: 'true'}));
call('network', {...network, mode: 'none'});
assert.match(config, /tproxy-port: 0/);
assert.doesNotMatch(config, /routing-mark: 359/);
console.log('TUN/TProxy settings and subscription retention checks passed');
const providerConfig = base + 'proxy-providers:\n  remote:\n    type: http\n    url: https://example.org/proxies.yaml\n    override: {skip-cert-verify: true, routing-mark: 123}\n';
const managedProvider = api.call('network', providerConfig, network);
assert.match(managedProvider, /skip-cert-verify: true/);
assert.doesNotMatch(managedProvider, /routing-mark: 123/);
assert.match(managedProvider, /routing-mark: 359/);

const customController = base + 'external-controller: 127.0.0.1:9097\n';
const customManaged = api.call('network', customController, network);
assert.equal(api.call('summary', customManaged).controller, '127.0.0.1:9097');
const customRefreshed = api.call('subscription', customManaged, {template: base, sources: [subscription], refresh: true});
assert.equal(api.call('summary', customRefreshed).controller, '127.0.0.1:9097');

const controlled = api.call('controller', customManaged, {address: '0.0.0.0', port: '9197'});
assert.equal(api.call('summary', controlled).controller, '0.0.0.0:9197');
assert.equal(api.call('summary', api.call('network', controlled, network)).controller, '0.0.0.0:9197');
assert.throws(() => api.call('controller', controlled, {address: '999.1.1.1', port: 9097}));
assert.throws(() => api.call('controller', controlled, {address: '0.0.0.0', port: 65536}));
// Real OpenWrt defaults: shared DNS policies survive both capture modes.
const DefaultTemplate = new Function('baseclass', fs.readFileSync(__dirname + '/../htdocs/luci-static/resources/mclash/template.js', 'utf8'))({extend: members => function() {Object.assign(this, members);}});
const defaultConfig = fs.readFileSync(__dirname + '/../root/etc/mclash/config.yaml', 'utf8');
for (const profile of [defaultConfig, new DefaultTemplate().text]) {
 assert.match(profile, /log-level: error/);
 assert.match(profile, /enhanced-mode: fake-ip/);
 assert.match(profile, /listen: 0\.0\.0\.0:1053/);
 assert.match(profile, /respect-rules: true/);
 assert.match(profile, /proxy-server-nameserver:/);
 assert.match(profile, /nameserver-policy:/);
 assert.doesNotMatch(profile, /^secret:/m);
 const initial = api.call('summary', profile);
 assert.deepEqual(initial.nodes,[]);
 assert.doesNotMatch(initial.dnsYaml,/proxies:/);
 assert.ok(initial.groups.some(g => g.name === '🚀 Domestic'));
 assert.ok(initial.groups.some(g => g.name === '🌍 Foreign'));
 for (const mode of ['tun', 'tproxy']) {
  const captured = api.call('network', profile, {...network, mode, ipv6:false});
  assert.match(captured, /enhanced-mode: fake-ip/);
  assert.match(captured, /proxy-server-nameserver:/);
  assert.match(captured, /nameserver-policy:/);
 }
}
assert.equal(api.call('summary', defaultConfig).network.mode, 'none');
console.log('Shared default DNS and capture retention checks passed');

// Keep existing DNS strings verbatim: yaml_edit's map emitter escapes slash in
// quoted URLs with policy fragments, which Go's YAML parser rejects.
const dnsProfile = `proxies: []
proxy-groups: []
rules: [MATCH,DIRECT]
dns:
  enable: true
  nameserver:
    - https://1.1.1.1/dns-query#🌍 Foreign
  nameserver-policy:
    "geosite:cn": [https://dns.alidns.com/dns-query]
`;
for (const mode of ['tun', 'tproxy']) {
 const result = api.call('network', dnsProfile, {...network,mode});
 assert.ok(result.includes('    - https://1.1.1.1/dns-query#🌍 Foreign'));
 assert.ok(!result.includes(String.raw`\/`), 'DNS URLs must not acquire invalid YAML slash escapes');
}

assert.equal(api.call('summary', dnsProfile).network.lan, true, 'older profiles keep LAN capture enabled');
const lanOff = api.call('network', dnsProfile, {...network, mode:'tproxy',lan:false});
assert.equal(api.call('summary',lanOff).network.lan,false);
assert.throws(()=>api.call('network',dnsProfile,{...network,lan:'false'}));

const access = ['192.168.10.100','192.168.10.0/24','192.168.10.100-192.168.10.150','fd00::/64'];
assert.deepEqual(api.call('summary',api.call('network',dnsProfile,{...network,lan:false,access})).network.access,access);
for (const bad of ['192.168.10.999','192.168.10.0/33','192.168.10.150-192.168.10.100','fd00::/129','1:::2','1.2.3.4; drop']) {
 assert.throws(()=>api.call('network',dnsProfile,{...network,access:[bad]}));
}

const marker = '# Mclash OpenWrt controller: true';
let repeated = marker+'\n'+marker+'\n'+customManaged;
for (let attempt=0; attempt<4; attempt++) {
 repeated=api.call('subscription',repeated,{template:marker+'\n'+base,sources:[subscription],refresh:true});
 assert.equal(repeated.split('\n').filter(line=>line.trim()===marker).length,1,'subscription retains exactly one controller marker');
 repeated=api.call('network',repeated,network);
 assert.equal(repeated.split('\n').filter(line=>line.trim()===marker).length,1);
}

// Extract existing airport nodes for an independent refresh without fetching peers.
const airportOne = 'proxies: [{name: edge, type: http, server: one.example, port: 80}, {name: downstream, type: http, server: down.example, port: 80, dialer-proxy: edge}]';
const airportTwo = 'proxies: [{name: edge, type: http, server: two.example, port: 8080}]';
let airports = api.call('subscription', base, {template: base, sources: [airportOne, airportTwo], refresh: true});
airports = api.call('addNode', airports, {link: 'http://manual.example/#manual-airport'});
const retained = api.call('subscriptionSources', airports, {count: 2});
assert.match(retained[0], /dialer-proxy: edge/);
assert.doesNotMatch(retained.join(''), /manual-airport/);
const refreshedAirports = api.call('subscription', airports, {template: base, sources: [airportOne.replace('one.example','new.example'), retained[1]], refresh: true});
assert.deepEqual(api.call('subscriptionSources', refreshedAirports, {count: 2})[1], retained[1]);
assert.match(refreshedAirports, /new.example/);
assert.ok(api.call('summary', refreshedAirports).manualNodes.includes('manual-airport'));
const singleAirport = api.call('subscription', base, {template: base, sources: [airportOne], refresh: true});
assert.match(api.call('subscriptionSources', singleAirport, {count: 1})[0], /name: edge/);
console.log('Independent airport refresh preserves peer and manual nodes');

const stablePrefixes = ['2-', '1-'];
const reorderedAirports = api.call('subscription', airports, {template: base, sources: [retained[1],retained[0]], prefixes:stablePrefixes, refresh:true});
assert.deepEqual(api.call('subscriptionSources', reorderedAirports, {count:2,prefixes:stablePrefixes}), [retained[1],retained[0]]);
assert.ok(api.call('summary',reorderedAirports).nodes.includes('1-edge'));
const onlySecond = api.call('subscription', airports, {template: base, sources:[retained[1]],prefixes:['2-'],refresh:true});
assert.ok(api.call('summary',onlySecond).nodes.includes('2-edge'));
assert.match(api.call('subscriptionSources', onlySecond, {count:1,prefixes:['2-']})[0],/server: two.example/);
const allRemoved = api.call('subscription', onlySecond, {template:base,sources:[],prefixes:[],allowEmpty:true,refresh:true});
assert.deepEqual(api.call('summary',allRemoved).nodes,['manual-airport']);
console.log('Airport ordering and deletion keep stable node identities');

// Delete the last source without the manual node used by the tests above.
const defaultImported = api.call('subscription', new DefaultTemplate().text, {
 template: new DefaultTemplate().text, sources: [airportOne], refresh: true
});
const emptySubscriptions = api.call('subscription', defaultImported, {
 template: new DefaultTemplate().text, sources: [], prefixes: [], allowEmpty: true, refresh: true
});
assert.deepEqual(api.call('summary', emptySubscriptions).nodes, []);
assert.ok(api.call('summary', emptySubscriptions).groups.every(group => group.proxies.length > 0));
const withHost = api.call('host', defaultImported, {host: 'override.example'});
const removedWithHost = api.call('subscription', withHost, {
 template: new DefaultTemplate().text, sources: [], prefixes: [], allowEmpty: true, refresh: true
});
assert.deepEqual(api.call('summary', removedWithHost).nodes, []);
assert.equal(api.call('summary', removedWithHost).host, 'override.example');
const directlyReferenced = api.call('rules', defaultImported, {rules: ['MATCH,edge']});
assert.throws(() => api.call('subscription', directlyReferenced, {
 template: new DefaultTemplate().text, sources: [], prefixes: [], allowEmpty: true, refresh: true
}), /still referenced by rules/);
const filteredAirports = api.call('group', airports, {
 oldName: 'custom', group: {name: 'custom', type: 'select'}, filter: '^1-', includeDirect: false
});
assert.throws(() => api.call('subscription', filteredAirports, {
 template: base, sources: [retained[1]], prefixes: ['2-'], refresh: true
}), /No nodes match/);
const deletedFilteredAirport = api.call('subscription', filteredAirports, {
 template: base, sources: [retained[1]], prefixes: ['2-'], allowEmpty: true, refresh: true
});
const deletedSummary = api.call('summary', deletedFilteredAirport);
assert.deepEqual(new Set(deletedSummary.nodes), new Set(['2-edge', 'manual-airport']));
assert.deepEqual(deletedSummary.groups.find(group => group.name === 'custom').proxies, ['DIRECT']);
assert.equal(deletedSummary.filters.custom, '^1-');
assert.equal(deletedSummary.direct.custom, false);
const restoredAirports = api.call('subscription', deletedFilteredAirport, {
 template: base, sources: retained, prefixes: ['1-', '2-'], refresh: true
});
assert.deepEqual(api.call('summary', restoredAirports).groups.find(group => group.name === 'custom').proxies, ['1-edge', '1-downstream']);
console.log('Explicit subscription deletion supports empty nodes and filtered groups');

// Import only embedded nodes, even when a subscription supplies dialer groups.
const groupedAirport = `proxies:
  - {name: local, type: http, server: local.example, port: 80, headers: {X-Test: keep}}
  - {name: remote, type: anytls, server: remote.example, port: 443, password: test-only, dialer-proxy: upstream}
  - {name: chained, type: vless, server: chained.example, port: 443, uuid: 00000000-0000-4000-8000-000000000004, dialer-proxy: local}
proxy-groups:
  - {name: upstream, type: select, proxies: [DIRECT, fastest, local]}
  - {name: fastest, type: url-test, proxies: [local], url: 'https://www.gstatic.com/generate_204', interval: 300}
  - {name: unused, type: select, proxies: [remote]}
dns: {nameserver: [unwanted.example]}
rules: [MATCH,upstream]
rule-providers: {unwanted: {type: http, url: 'https://unwanted.example/rules'}}
secret: subscription-secret-test-only
`;
const nodesOnly = api.call('subscription',base,{template:base,sources:[groupedAirport],refresh:true});
assert.doesNotMatch(nodesOnly,/dialer-proxy: upstream|fastest|unused|unwanted.example|subscription-secret-test-only|Mclash dialer:|subscription-groups:/);
assert.match(nodesOnly,/dialer-proxy: local/);
assert.match(nodesOnly,/type: anytls/);
assert.match(nodesOnly,/X-Test: keep/);
assert.deepEqual(api.call('summary',nodesOnly).groups.map(g=>g.name),api.call('summary',base).groups.map(g=>g.name));
assert.deepEqual(api.call('summary',nodesOnly).rules,api.call('summary',base).rules);
assert.equal(api.call('summary',nodesOnly).dnsYaml,api.call('summary',base).dnsYaml);
const grouped = api.call('subscription',base,{template:base,sources:[groupedAirport,groupedAirport],refresh:true});
assert.doesNotMatch(grouped,/dialer-proxy: upstream|fastest|unused|unwanted.example/);
assert.match(grouped,/dialer-proxy: 1-local/);
assert.match(grouped,/dialer-proxy: 2-local/);
const groupedSources=api.call('subscriptionSources',grouped,{count:2});
assert.match(groupedSources[0],/dialer-proxy: local/);
assert.doesNotMatch(groupedSources[0],/proxy-groups:|dns:|rules:|secret:|dialer-proxy: upstream/);
const independentlyUpdated=api.call('subscription',grouped,{template:base,sources:[groupedAirport.replace('remote.example','updated.example'),groupedSources[1]],prefixes:['1-','2-'],refresh:true});
assert.equal(api.call('subscriptionSources',independentlyUpdated,{count:2})[1],groupedSources[1]);
assert.match(independentlyUpdated,/updated.example/);
assert.doesNotMatch(independentlyUpdated,/dialer-proxy: upstream/);
const directDialer=api.call('subscription',base,{template:base,sources:[airportOne.replace('dialer-proxy: edge','dialer-proxy: DIRECT')],refresh:true});
assert.match(directDialer,/dialer-proxy: DIRECT/);
console.log('Node-only subscriptions discard external dialers and preserve node fields and local policies');

// Existing block-style nodes and later edits keep one physical line per node.
const blockNodes = `# keep header
proxies:
  - name: "special: #node"
    type: http
    server: example.org
    port: 80
    headers:
      X-Test: "first\\nsecond"
    alpn: [h2, http/1.1]
  - name: second
    type: http
    server: second.example
    port: 8080
proxy-groups: [{name: local, type: select, proxies: [DIRECT]}]
rules: ["MATCH,DIRECT"]
`;
const compactNodes = api.call('formatNodes',blockNodes);
const nodeLines = compactNodes.split('proxy-groups:')[0].split('\n').filter(line=>line.trim().startsWith('-'));
assert.equal(nodeLines.length,2);
assert.ok(nodeLines.every(line=>/^\s*- \{.*\}$/.test(line)));
assert.match(nodeLines[0],/name: "special: #node"/);
assert.match(nodeLines[0],/headers: \{X-Test: "first\\nsecond"\}/);
assert.match(nodeLines[0],/alpn: \[h2, http\/1.1\]/);
assert.ok(compactNodes.startsWith('# keep header\n'));
assert.equal(compactNodes.slice(compactNodes.indexOf('proxy-groups:')),blockNodes.slice(blockNodes.indexOf('proxy-groups:')));
assert.equal(api.call('formatNodes',compactNodes),compactNodes);
assert.equal(api.call('formatNodes','proxies: []\nrules: ["MATCH,DIRECT"]\n'),'proxies: []\nrules: ["MATCH,DIRECT"]\n');
const importedNodeLines=nodesOnly.split('proxy-groups:')[0].split('\n').filter(line=>line.trim().startsWith('-'));
assert.equal(importedNodeLines.length,3);
assert.ok(importedNodeLines.every(line=>/^\s*- \{.*\}$/.test(line)));
console.log('Proxy nodes use one-line flow maps with nested values and escaped strings intact');

// Existing profiles migrate metadata and built-in references without renaming custom nodes.
const legacyProfile='# Mclash OpenWrt \u63a5\u7ba1: {"mode":"none","interfaces":["br-lan"],"lan":true,"router":true,"ipv6":false,"stack":"mixed"}\n# Mclash OpenWrt \u673a\u573a\u540d\u79f0: ["Custom"]\nproxies: [{name: Custom, type: http, server: example.org, port: 80}]\nproxy-groups: [{name: "🚀 \u56fd\u5185", type: select, proxies: [DIRECT, Custom]}, {name: "🌍 \u56fd\u5916", type: select, proxies: [DIRECT]}]\nrules: ["MATCH,🌍 \u56fd\u5916"]\n';
assert.equal(api.call('summary',legacyProfile).groups[0].name,'🚀 Domestic');
const migrated=api.call('dns',legacyProfile,{yaml:'nameserver: [1.1.1.1]'});
assert.match(migrated,/# Mclash OpenWrt capture:/);
assert.match(migrated,/# Mclash OpenWrt subscription-names: \["Custom"\]/);
assert.match(migrated,/MATCH,🌍 Foreign/);
assert.match(migrated,/name: Custom/);

// Exercise native YAML input through the shipped JavaScript bridge.
const yamlBase = 'proxies: [{name: Existing, type: direct}]\nproxy-groups: [{name: Select, type: select, proxies: [Existing, DIRECT]}]\nrules: ["MATCH,Select"]\n';
const importNodes = text => api.call('addNode', yamlBase, {link: text});
for (const text of ['{name: A, type: direct}', 'name: A\ntype: direct', '- {name: A, type: direct}', '[{name: A, type: direct}]', 'proxies: [{name: A, type: direct}]\nrules: []', '\uFEFF---\nname: A\ntype: direct\n---\n']) {
  assert.deepEqual(api.call('summary', importNodes(text)).manualNodes, ['A']);
}
const expandedYaml = importNodes(`
headers: &headers {Host: original.example, X-Test: keep}
first: &first {type: vmess, port: 443, network: ws, ws-opts: {headers: *headers}}
second: &second {port: 80, udp: true}
proxies:
  - {name: A, <<: [*first, *second], port: 8443}
  - name: B
    type: future-core-protocol
    arbitrary-options: {peers: [{ip: '::1', allowed: ['0.0.0.0/0']}], enabled: true}
rules: ["MATCH,REJECT"]
dns: {nameserver: [9.9.9.9]}
`);
assert.match(expandedYaml, /port: 8443/);
assert.match(expandedYaml, /udp: true/);
assert.match(expandedYaml, /Host: original.example/);
assert.match(expandedYaml, /future-core-protocol/);
assert.match(expandedYaml, /arbitrary-options:/);
assert.doesNotMatch(expandedYaml, /<<:|9\.9\.9\.9|MATCH,REJECT/);
assert.match(expandedYaml, /MATCH,Select/);
assert.deepEqual(api.call('summary', expandedYaml).groups[0].proxies, ['A', 'B', 'Existing', 'DIRECT']);
assert.ok(expandedYaml.split('\n').filter(line => /^\s*- \{.*name:/.test(line)).length >= 3);
assert.deepEqual(api.call('summary', importNodes('name: A\ntype: direct\n---\nname: B\ntype: dns')).manualNodes, ['A', 'B']);
const renamedYaml = importNodes(`
- {name: Existing, type: direct}
- {name: Select, type: custom, dialer-proxy: Existing}
- {name: DIRECT, type: direct}
- {name: Existing (2), type: custom, dialer-proxy: Select}
`);
assert.deepEqual(api.call('summary', renamedYaml).manualNodes, ['Existing (2)', 'Select (2)', 'DIRECT (2)', 'Existing (2) (2)']);
assert.match(renamedYaml, /dialer-proxy: Existing \(2\)/);
assert.match(renamedYaml, /dialer-proxy: Select \(2\)/);
const hostYaml = api.call('addNode', api.call('host', yamlBase, {host: 'override.example'}), {link: '{name: WS, type: vmess, network: ws, ws-opts: {headers: {Host: original.example}}}'});
assert.match(hostYaml, /Host: override.example/);
for (const text of ['', 'proxies: {}', 'rules: []', 'name: A', '[{name: A, type: direct}, {name: B}]', '[{name: A, type: direct}, {name: A, type: direct}]', '{name: A, type: http, <<: *missing}', '{name: A, type: http, <<: 123}', 'name: A\ntype: http\npassword: [private-secret', 'name: A\ntype: http\noptions: &loop [*loop]']) {
  assert.throws(() => importNodes(text), error => !error.message.includes('private-secret'));
}
assert.throws(() => importNodes('x'.repeat(8 * 1024 * 1024 + 1)), /8 MiB/);
assert.throws(() => importNodes('é'.repeat(4 * 1024 * 1024 + 1)), /8 MiB/);
console.log('Mihomo YAML imports preserve fields, expand aliases and remap batch references atomically');

// Source policies keep the firewall allowlist compatible with old profiles.
const accessBase = 'mode: rule\nproxies: [{name: A, type: http, server: a.example, port: 80}, {name: B, type: http, server: b.example, port: 80}]\nproxy-groups: [{name: Select, type: select, proxies: [A, B]}]\nrules: ["DOMAIN,keep.example,DIRECT", "MATCH,Select"]\n';
const accessOptions = {mode:'tproxy',interfaces:['br-lan'],lan:false,router:true,ipv6:true,stack:'mixed',access:['192.168.1.10-192.168.1.20','fd00::10','192.168.2.0/24'],accessPolicies:{'192.168.1.10-192.168.1.20':'A','fd00::10':'B'}};
const accessConfig = api.call('network',accessBase,accessOptions);
assert.deepEqual(api.call('summary',accessConfig).network,accessOptions);
assert.deepEqual(api.call('summary',accessConfig).rules,['DOMAIN,keep.example,DIRECT','MATCH,Select']);
assert.match(accessConfig,/SRC-IP-CIDR,fd00::10\/128,B/);
assert.doesNotMatch(accessConfig, /\\\//, 'Go YAML rejects escaped slash in emitted rules');
const accessBody=accessConfig.split('\n').filter(line=>!line.startsWith('#')).join('\n');
const ipv4Rules=[...accessBody.matchAll(/SRC-IP-CIDR,(192\.168\.1\.\d+)\/(\d+),A/g)];
assert.ok(ipv4Rules.length>0);
let covered=[];
for (const [,ip,prefix] of ipv4Rules) {
 const start=Number(ip.split('.').at(-1)),count=2**(32-Number(prefix));
 for(let n=start;n<start+count;n++)covered.push(n);
}
assert.deepEqual(covered,[10,11,12,13,14,15,16,17,18,19,20]);
assert.doesNotMatch(accessConfig,/SRC-IP-CIDR,192\.168\.2/);
assert.equal(api.call('network',accessConfig,accessOptions),accessConfig,'network reapplication must not duplicate managed rules');
for(const mode of ['tun','tproxy']) {
 const applied=api.call('network',accessConfig,{...accessOptions,mode});
 assert.deepEqual(api.call('summary',applied).rules,['DOMAIN,keep.example,DIRECT','MATCH,Select']);
}
const defaultAccess=api.call('network',accessConfig,{...accessOptions,accessPolicies:{}});
assert.doesNotMatch(defaultAccess,/SRC-IP-CIDR|access-rules:/);
assert.deepEqual(api.call('summary',defaultAccess).network.access,accessOptions.access);
const disabledAccess=api.call('network',accessConfig,{...accessOptions,mode:'none'});
assert.doesNotMatch(disabledAccess,/SRC-IP-CIDR|access-rules:/);
assert.deepEqual(api.call('summary',disabledAccess).network.accessPolicies,accessOptions.accessPolicies);
for(const patch of [ {accessPolicies:{'192.168.9.1':'A'}}, {accessPolicies:{'fd00::10':'Missing'}}, {accessPolicies:{'fd00::10':'bad,node'}}, {accessPolicies:[]} ]) {
 assert.throws(()=>api.call('network',accessConfig,{...accessOptions,...patch}));
}
const editedAccess=api.call('rules',accessConfig,{rules:['MATCH,DIRECT']});
const reappliedAccess=api.call('network',editedAccess,accessOptions);
assert.deepEqual(api.call('summary',reappliedAccess).rules,['MATCH,DIRECT']);
const refreshedAccess=api.call('subscription',accessConfig,{template:accessBase,sources:[accessBase],refresh:true});
assert.deepEqual(api.call('summary',refreshedAccess).network.accessPolicies,accessOptions.accessPolicies);
assert.equal((refreshedAccess.split('\n').filter(line=>!line.startsWith('#')).join('\n').match(/SRC-IP-CIDR,fd00::10\/128,B/g)||[]).length,1);
const fullRange=api.call('network',accessBase,{...accessOptions,access:['0.0.0.0-255.255.255.255'],accessPolicies:{'0.0.0.0-255.255.255.255':'A'}});
assert.match(fullRange,/SRC-IP-CIDR,0\.0\.0\.0\/0,A/);
console.log('Source policies cover exact IP ranges, retain default routing and survive subscription refresh');

const domainsSource = `proxies:
  - {name: TLS, type: trojan, server: shared.example, port: 443, password: sample}
  - {name: WS, type: vless, server: shared.example, port: 443, tls: true, network: ws, ws-opts: {path: /socket}}
  - {name: Explicit, type: vmess, server: other.example, port: 443, tls: true, servername: explicit.example, network: ws, ws-opts: {headers: {host: explicit-host.example, X-Test: keep}}}
  - {name: V6, type: anytls, server: ipv6.example, port: 443, password: sample}
  - {name: Literal, type: http, server: 192.0.2.10, port: 80}
  - {name: Failed, type: ss, server: failed.example, port: 80, cipher: none, password: sample}
`;
assert.deepEqual(api.call('nodeDomains',domainsSource),['shared.example','other.example','ipv6.example','failed.example']);
const convertedDomains=api.call('resolveNodes',domainsSource,{addresses:{'shared.example':'203.0.113.2','other.example':'203.0.113.3','ipv6.example':'2001:db8::1','failed.example':'not-an-IP'}});
assert.equal((convertedDomains.match(/server: 203\.0\.113\.2/g)||[]).length,2);
assert.match(convertedDomains,/sni: shared.example/);
assert.match(convertedDomains,/servername: shared.example/);
assert.match(convertedDomains,/Host: shared.example/);
assert.match(convertedDomains,/servername: explicit.example/);
assert.match(convertedDomains,/host: explicit-host.example/);
assert.match(convertedDomains,/X-Test: keep/);
assert.match(convertedDomains,/server: failed.example/);
assert.match(convertedDomains,/2001:db8::1/);
assert.match(domainsSource,/server: shared.example/,'the original cache is never replaced');
for (const address of ['198.18.0.4','198.19.255.254']) {
 assert.match(api.call('resolveNodes',domainsSource,{addresses:{'shared.example':address}}),/server: shared.example/,'benchmark fake addresses never become node servers');
}
const fakeIpContext=api.call('summary',domainsSource+'dns: {enhanced-mode: fake-ip, fake-ip-range: 198.51.100.1/24, fake-ip-range6: "fd00:1234::1/64"}\n').fakeIpRanges;
assert.deepEqual(fakeIpContext,['198.51.100.1/24','fd00:1234::1/64']);
assert.deepEqual(api.call('summary',domainsSource+'dns: {enhanced-mode: redir-host}\n').fakeIpRanges,[]);
assert.deepEqual(api.call('summary',domainsSource+'dns: {enhanced-mode: fake-ip}\n').fakeIpRanges,['198.18.0.1/16','fc00::/18']);
for (const address of ['198.51.100.0','198.51.100.255','fd00:1234::42','fd00:1234:0:0:ffff:ffff:ffff:ffff']) {
 assert.match(api.call('resolveNodes',domainsSource,{addresses:{'shared.example':address},fakeIpRanges:fakeIpContext}),/server: shared.example/,'configured IPv4/IPv6 fake ranges retain domains');
}
for (const address of ['198.51.101.1','fd00:1234:0:1::42','2001:db8::42']) {
 assert.doesNotMatch(api.call('resolveNodes',domainsSource,{addresses:{'shared.example':address},fakeIpRanges:fakeIpContext}),/server: shared.example/,'addresses outside configured ranges remain usable');
}
const cachedNodeSource=api.call('nodeSource',domainsSource+'dns: {enable: false}\nrules: ["MATCH,REJECT"]\n');
assert.doesNotMatch(cachedNodeSource,/dns:|rules:/);
console.log('Node domain conversion preserves TLS/WS identity, retains unresolved domains and rejects default/custom fake IPs');

const TemplateClass=new Function('baseclass',fs.readFileSync(__dirname+'/../htdocs/luci-static/resources/mclash/template.js','utf8'))({extend:m=>function(){Object.assign(this,m);}});
const currentTemplate=new TemplateClass().text;
assert.doesNotMatch(api.call('summary',currentTemplate).rules.join('\n'),/GEOSITE|GEOIP/);
assert.equal(Object.keys(api.call('summary',currentTemplate).providers).length,8);
const restoredRules=api.call('resetRules',api.call('rules',defaultImported,{rules:['MATCH,DIRECT']}),{template:currentTemplate});
assert.deepEqual(api.call('summary',restoredRules).rules,api.call('summary',currentTemplate).rules);
assert.deepEqual(api.call('summary',restoredRules).nodes,api.call('summary',defaultImported).nodes);
assert.match(api.call('summary',restoredRules).dnsYaml,/rule-set:geosite-cn/);
const defaultProviders = api.call('summary', restoredRules).allProviders;
const editedAi = {...defaultProviders['geosite-ai'], url: 'https://example.test/custom-ai.mrs', interval: 1234};
const editedAds = {...defaultProviders['geosite-ads'], url: 'https://example.test/custom-ads.mrs'};
const customProvider = {type: 'inline', behavior: 'domain', payload: ['+.example.test']};
let customizedRules = api.call('provider', restoredRules, {name: 'geosite-ai', oldName: 'geosite-ai', provider: editedAi});
customizedRules = api.call('provider', customizedRules, {name: 'geosite-ads', oldName: 'geosite-ads', provider: editedAds});
customizedRules = api.call('provider', customizedRules, {name: 'custom', provider: customProvider});
const resetProviders = api.call('summary', api.call('resetRules', customizedRules, {template: currentTemplate}));
assert.deepEqual(resetProviders.providers['geosite-ai'], defaultProviders['geosite-ai']);
assert.deepEqual(resetProviders.allProviders['geosite-ads'], defaultProviders['geosite-ads']);
assert.ok(!resetProviders.providers['geosite-ads']);
assert.deepEqual(resetProviders.providers.custom, customProvider);
const resetInput='# Mclash OpenWrt subscription-urls: ["https://old.example/sub"]\n# Mclash HTTP/WS Host: "override.example"\n'+accessConfig+'\nsecret: local-test\nmixed-port: 17890\nauthentication: ["test:sample"]\n';
const resetProfile=api.call('resetSubscription',resetInput,{template:currentTemplate});
const resetSummary=api.call('summary',resetProfile);
assert.deepEqual(resetSummary.nodes,[]);
assert.equal(resetSummary.host,'');
assert.equal(resetSummary.secret,'local-test');
assert.match(resetProfile,/mixed-port: 17890/);
assert.match(resetProfile,/test:sample/);
assert.deepEqual(resetSummary.network.access,accessOptions.access);
assert.equal(resetSummary.network.accessPolicies,undefined);
assert.equal(resetSummary.network.mode,'tproxy');
assert.deepEqual(resetSummary.rules,api.call('summary',currentTemplate).rules);
assert.doesNotMatch(resetProfile,/subscription-urls|access-rules:|Mclash HTTP\/WS Host:/);
const readded=api.call('subscription',resetProfile,{template:currentTemplate,sources:[accessBase],refresh:false});
assert.deepEqual(api.call('summary',readded).rules,resetSummary.rules);
assert.equal(api.call('summary',readded).secret,'local-test');
const editedReadd=api.call('rules',readded,{rules:['MATCH,DIRECT']});
assert.deepEqual(api.call('summary',api.call('subscription',editedReadd,{template:currentTemplate,sources:[accessBase],refresh:true})).rules,['MATCH,DIRECT']);
console.log('Last-subscription deletion resets profile defaults and retains router connection and capture settings');

// Built-in policy choices remain explicit across filtering, refresh and renames.
for (const [includeDirect,includeReject] of [[false,false],[true,false],[false,true],[true,true]]) {
 let profile=api.call('group',defaultImported,{group:{name:'builtins',type:'select'},filter:'edge',includeDirect,includeReject});
 const builtinMembers=[...(includeDirect?['DIRECT']:[]),...(includeReject?['REJECT']:[])];
 function check(content,name='builtins') {
  const state=api.call('summary',content),members=state.groups.find(g=>g.name===name).proxies;
  assert.deepEqual(members.filter(n=>['DIRECT','REJECT'].includes(n)),builtinMembers);
  assert.equal(state.direct[name],includeDirect);assert.equal(state.reject[name],includeReject);
 }
 check(profile);
 profile=api.call('subscription',profile,{template:currentTemplate,sources:[airportOne],refresh:true});check(profile);
 profile=api.call('group',profile,{oldName:'builtins',group:{name:'renamed-builtins',type:'select'},filter:'edge'});check(profile,'renamed-builtins');
 if (includeDirect||includeReject) {
  profile=api.call('group',profile,{oldName:'renamed-builtins',group:{name:'renamed-builtins',type:'select'},filter:'^missing$'});
  assert.deepEqual(api.call('summary',profile).groups.find(g=>g.name==='renamed-builtins').proxies,builtinMembers);
 } else {
  assert.throws(()=>api.call('group',profile,{oldName:'renamed-builtins',group:{name:'renamed-builtins',type:'select'},filter:'^missing$'}),/No nodes match/);
 }
 profile=api.call('deleteGroup',profile,{name:'renamed-builtins'});
 assert.equal(api.call('summary',profile).reject['renamed-builtins'],undefined);
 assert.equal(api.call('summary',profile).direct['renamed-builtins'],undefined);
}
for (const start of [currentTemplate,defaultConfig,resetProfile]) {
 const imported=api.call('subscription',start,{template:currentTemplate,sources:[airportOne],refresh:true});
 assert.ok(!api.call('summary',imported).groups.find(g=>g.name==='🌍 Foreign').proxies.includes('DIRECT'));
 assert.ok(api.call('summary',imported).groups.find(g=>g.name==='🚀 Domestic').proxies.includes('DIRECT'));
}
const legacyReject=api.call('summary','# Mclash 代理组 REJECT: {"custom":true}\n'+base);
assert.equal(legacyReject.reject.custom,true);
console.log('Four built-in policies survive refresh, rename and deletion; Foreign imports only nodes');

const ipBase=`proxies:
  - {name: keep-v4, type: http, server: 192.0.2.1, port: 80}
  - {name: keep-short, type: http, server: 8.8.8.8, port: 8080}
  - {name: keep-v6, type: http, server: '[fe80::1%eth0]', port: 443}
  - {name: keep-mapped, type: http, server: '::ffff:192.0.2.1', port: 443}
  - {name: keep-domain, type: http, server: proxy.example, port: 80}
  - {name: skip-v4, type: http, server: 198.51.100.2, port: 80}
proxy-groups: [{name: Filtered, type: select, proxies: [DIRECT]}]
rules: ["MATCH,DIRECT"]
`;
function filtered(profile,ipFilter,extra={}) {return api.call('group',profile,{oldName:'Filtered',group:{name:'Filtered',type:'select'},filter:'^keep',ipFilter,...extra});}
for(const [choice,names] of [['ipv4',['keep-v4','keep-short']],['ipv6',['keep-v6','keep-mapped']],['xxx.*',['keep-v4']],['port:80,443',['keep-v4','keep-v6','keep-mapped','keep-domain']],['port80',['keep-v4','keep-domain']]]) {
 const result=filtered(ipBase,choice,{includeDirect:false,includeReject:true});
 assert.deepEqual(api.call('summary',result).groups[0].proxies,['REJECT',...names]);
 assert.equal(api.call('summary',result).ipFilters.Filtered,choice);
 const renamed=api.call('group',result,{oldName:'Filtered',group:{name:'Renamed',type:'select'}});
 assert.equal(api.call('summary',renamed).ipFilters.Renamed,choice);
 assert.equal(api.call('summary',api.call('deleteGroup',renamed,{name:'Renamed'})).ipFilters.Renamed,undefined);
 assert.equal(api.call('summary',filtered(result,'')).groups[0].proxies.length,6);
}
for(const invalid of ['port:','port:0','port:65536','port:80,','invalid']) assert.throws(()=>filtered(ipBase,invalid),/Invalid IP/);
assert.throws(()=>filtered(ipBase,'port:65535',{includeDirect:false,includeReject:false}),/No nodes match/);

const schema=api.call('nodeSchema','');assert.ok(schema.protocols.wireguard);assert.ok(schema.fields.VmessOption['ws-opts']);
let manualProfile=api.call('saveNode',ipBase,{node:{name:'Manual editable',type:'http',server:'192.0.2.10',port:80,headers:{'X-Custom':'keep'}}});
const originalManual=api.call('readNode',manualProfile,{name:'Manual editable'});
manualProfile=api.call('group',manualProfile,{oldName:'Filtered',group:{name:'Filtered',type:'select'},ipFilter:'port:80',includeDirect:true});
manualProfile=api.call('rules',manualProfile,{rules:['DOMAIN,example.org,Manual editable','MATCH,DIRECT']});
manualProfile=api.call('network',manualProfile,{mode:'tproxy',interfaces:['br-lan'],router:true,ipv6:false,access:['192.168.1.10'],accessPolicies:{'192.168.1.10':'Manual editable'}});
const editedManual={...originalManual,name:'Renamed manual',port:443};
const manualRenamed=api.call('saveNode',manualProfile,{original:originalManual,node:editedManual});
const manualState=api.call('summary',manualRenamed);
assert.equal(manualState.network.accessPolicies['192.168.1.10'],'Renamed manual');
assert.ok(manualState.rules.includes('DOMAIN,example.org,Renamed manual'));
assert.ok(!manualState.groups.find(g=>g.name==='Filtered').proxies.includes('Renamed manual'),'port edits refresh filtered groups');
assert.equal((manualRenamed.split('\n').filter(line=>!line.startsWith('#')).join('\n').match(/SRC-IP-CIDR,192\.168\.1\.10\/32,Renamed manual/g)||[]).length,1,'managed source rules are rebuilt once');
assert.deepEqual(api.call('readNode',manualRenamed,{name:'Renamed manual'}).headers,{'X-Custom':'keep'});
const sameNameEdit=api.call('saveNode',manualProfile,{original:originalManual,node:{...originalManual,port:443}});
assert.ok(!api.call('summary',sameNameEdit).groups.find(g=>g.name==='Filtered').proxies.includes('Manual editable'));
let chainEditable=api.call('saveNode',ipBase,{node:originalManual});
chainEditable=api.call('chain',chainEditable,{id:'1',prepend:true,selected:['Manual editable'],targets:['keep-domain']});
chainEditable=api.call('saveNode',chainEditable,{original:originalManual,node:{...originalManual,name:'Chain renamed'}});
assert.deepEqual(api.call('summary',chainEditable).chains['1'].front,['Chain renamed']);
assert.match(chainEditable,/dialer-proxy: Chain renamed/);
assert.throws(()=>api.call('saveNode',manualRenamed,{original:editedManual,node:{...editedManual,port:0}}),/port/);
assert.throws(()=>api.call('saveNode',manualRenamed,{original:{...editedManual,server:'stale.example'},node:editedManual}),/changed/);
assert.throws(()=>api.call('saveNode',manualRenamed,{node:editedManual}),/conflicts/);
const share=api.call('shareNode',manualRenamed,{name:'Renamed manual'});assert.equal(share.link,null);assert.match(share.yaml,/X-Custom/);
const simple=api.call('saveNode',ipBase,{node:{name:'Shareable',type:'http',server:'127.0.0.1',port:80}});
assert.match(api.call('shareNode',simple,{name:'Shareable'}).link,/^http:\/\//);
assert.deepEqual(api.call('subscriptionProxy','mixed-port: 7890\nauthentication: ["sample:test"]'),{proxy:'socks5h://127.0.0.1:7890',credentials:'sample:test'});
assert.deepEqual(api.call('subscriptionProxy','port: 8080'),{proxy:'http://127.0.0.1:8080',credentials:''});
assert.throws(()=>api.call('subscriptionProxy','mixed-port: 0'),/local proxy port/);
console.log('IP/port filters, manual edits, reference safety, lossless sharing and runtime proxy settings passed');
let strictProfile=api.call('resetRules',defaultImported,{template:currentTemplate});
let strictState=api.call('summary',strictProfile);
assert.equal(strictState.ruleState.rules[0].enabled,false);
assert.match(strictState.ruleState.rules[1].text,/DST-PORT,443/);
assert.equal(strictState.ruleState.rules[1].enabled,false);
assert.equal(strictState.ruleState.rules.at(-1).text,'MATCH,🌍 Foreign');
assert.ok(strictState.allProviders['geosite-ads']);
assert.ok(!strictState.providers['geosite-ads']);
const toggleEntries=strictState.ruleState.rules.map(e=>({...e}));toggleEntries[0].enabled=true;
strictProfile=api.call('ruleEntries',strictProfile,{entries:toggleEntries});
assert.ok(api.call('summary',strictProfile).providers['geosite-ads']);
assert.equal(api.call('summary',strictProfile).rules[0],'RULE-SET,geosite-ads,REJECT');
assert.throws(()=>api.call('ruleEntries',strictProfile,{entries:toggleEntries.slice(0,-1)}),/MATCH/);
const forceMatch=toggleEntries.map(e=>({...e}));forceMatch.at(-1).enabled=false;
assert.equal(api.call('summary',api.call('ruleEntries',strictProfile,{entries:forceMatch})).ruleState.rules.at(-1).enabled,true);
const activeProvider=api.call('summary',strictProfile).providers['geosite-ai'];
strictProfile=api.call('provider',strictProfile,{oldName:'geosite-ai',name:'geosite-ai',provider:{...activeProvider,proxy:'DIRECT'}});
assert.equal(api.call('summary',strictProfile).providers['geosite-ai'].proxy,'DIRECT');
assert.throws(()=>api.call('provider',strictProfile,{oldName:'geosite-ai',name:'geosite-ai',provider:{...activeProvider,'mclash-disabled':true}}),/referencing/);
assert.throws(()=>api.call('deleteProvider',strictProfile,{name:'geosite-cn'}),/referenced/);
strictProfile=api.call('subscription',strictProfile,{template:currentTemplate,sources:[airportOne],refresh:true});
assert.equal(api.call('summary',strictProfile).ruleState.rules[0].enabled,true);
assert.equal(api.call('summary',strictProfile).providers['geosite-ai'].proxy,'DIRECT');
console.log('Strict default enablement, provider activation, download proxy and MATCH protection passed');
const scopedBase=`proxies:
 - {name: Up, type: http, server: 127.0.0.1, port: 18081}
 - {name: Target, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
 - {name: Scoped, type: select, proxies: [Target]}
 - {name: Plain, type: select, proxies: [Target]}
rules: ["MATCH,Scoped"]
`;
const scoped=api.call('group',scopedBase,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Up'}});
assert.match(scoped,/dialer-proxy: Up/);assert.match(scoped,/# Mclash group-chain-state:/);
const scopedSummary=api.call('summary',scoped);
assert.deepEqual(scopedSummary.nodes,['Up','Target']);
assert.equal(scopedSummary.groups.find(g=>g.name==='Scoped')['mclash-chain-upstream'],'Up');
assert.deepEqual(scopedSummary.groups.find(g=>g.name==='Plain').proxies,['Target']);
assert.doesNotMatch(api.call('nodeSource',scoped),/dialer-proxy/);
const scopedOff=api.call('group',scoped,{oldName:'Scoped',group:{name:'Scoped',type:'select'}});
assert.doesNotMatch(scopedOff,/dialer-proxy|group-chain-state/);
assert.equal(api.call('summary',scopedOff).groups.length,2);
assert.throws(()=>api.call('group',scopedBase,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Scoped'}}),/upstream|cycle/);
const cyclic=scopedBase.replace('name: Plain, type: select, proxies: [Target]','name: Plain, type: select, proxies: [Scoped]');
assert.throws(()=>api.call('group',cyclic,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Plain'}}),/cycle/);
for (const stack of ['mixed','system','gvisor','mips']) {
 const captured=api.call('network',scopedBase,{mode:'tun',interfaces:['br-lan'],stack});
 assert.equal(api.call('summary',captured).network.stack,stack);assert.match(captured,new RegExp('stack: '+stack));
}
console.log('Group-scoped chains, isolation, disable cleanup, cycles and four TUN stacks passed');
const sourceOptions={mode:'tproxy',interfaces:['br-lan'],access:['192.168.1.128/25','192.168.2.0/24'],accessSubRules:{
 '192.168.1.128/25':['GEOSITE,cn,DIRECT','GEOIP,CN,DIRECT','MATCH,Target'],
 '192.168.2.0/24':['DOMAIN-SUFFIX,netflix.com,Up','MATCH,Target']}};
const userSub=scopedBase+'sub-rules: {mclash-source-1: ["MATCH,DIRECT"]}\n';
const sourceScoped=api.call('network',userSub,sourceOptions);
assert.match(sourceScoped,/SUB-RULE,\(SRC-IP-CIDR,192\.168\.1\.128\/25\),mclash-source-1-/);
assert.match(sourceScoped,/SUB-RULE,\(SRC-IP-CIDR,192\.168\.2\.0\/24\),mclash-source-2/);
assert.deepEqual(api.call('summary',sourceScoped).network.accessSubRules,sourceOptions.accessSubRules);
assert.deepEqual(api.call('summary',sourceScoped).rules,['MATCH,Scoped']);
const sourceAgain=api.call('network',sourceScoped,sourceOptions);
assert.equal(sourceAgain,sourceScoped);
const sourceClear=api.call('network',sourceScoped,{...sourceOptions,accessSubRules:{}});
assert.doesNotMatch(sourceClear,/access-sub-rules:|mclash-source-1-:/);
assert.match(sourceClear,/mclash-source-1:/);
assert.deepEqual(api.call('summary',sourceClear).rules,['MATCH,Scoped']);
assert.throws(()=>api.call('network',scopedBase,{...sourceOptions,accessPolicies:{'192.168.1.128/25':'Up'}}),/Invalid source rules/);
assert.throws(()=>api.call('network',scopedBase,{...sourceOptions,accessSubRules:{'192.168.1.128/25':['MATCH,Missing']}}),/target/);
assert.throws(()=>api.call('network',scopedBase,{...sourceOptions,accessSubRules:{'192.168.1.128/25':['DOMAIN,x.example,Up']}}),/MATCH/);
const sourceRefresh=api.call('subscription',sourceScoped,{template:scopedBase,sources:[scopedBase],refresh:true});
assert.deepEqual(api.call('summary',sourceRefresh).network.accessSubRules,sourceOptions.accessSubRules);
const resetSources=api.call('resetSubscription',sourceScoped,{template:currentTemplate});
assert.equal(api.call('summary',resetSources).network.accessSubRules,undefined);
console.log('Per-source SUB-RULE routing, validation, stable generation, refresh and cleanup passed');
const markedHost=api.call('host',base,{host:'canonical.example'});
assert.match(markedHost,/# Mclash VMess HTTP\/WS Host: "canonical.example"/);
assert.doesNotMatch(markedHost,/# Mclash HTTP\/WS Host:/);
assert.equal(api.call('summary',markedHost).host,'canonical.example');
assert.equal(api.call('summary','# Mclash HTTP/WS Host: "legacy.example"\n'+base).host,'legacy.example');
const clearedBoth=api.call('host','# Mclash HTTP/WS Host: "legacy.example"\n'+markedHost,{host:''});
assert.doesNotMatch(clearedBoth,/# Mclash (?:VMess )?HTTP\/WS Host:/);
assert.ok(api.call('summary',markedHost).actions.includes('host'));
const oldNodes='proxies: [{name: Same, type: http, port: 80, server: a.example}, {name: Gone, type: direct}]';
const newNodes='proxies: [{server: a.example, port: 80, type: http, name: Same}, {name: New, type: direct}]';
assert.deepEqual(api.call('subscriptionChanges',oldNodes,{after:newNodes}),{added:['New'],changed:[],deleted:['Gone']});
assert.deepEqual(api.call('subscriptionChanges',oldNodes,{after:newNodes.replace('port: 80','port: 443')}),{added:['New'],changed:['Same'],deleted:['Gone']});
assert.deepEqual(api.call('subscriptionChanges',scopedBase,{after:scoped}),{added:[],changed:[],deleted:[]});
let protectedUp=api.call('saveNode',scopedBase,{node:{name:'Manual upstream',type:'http',server:'127.0.0.1',port:18083}});
protectedUp=api.call('group',protectedUp,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Manual upstream'}});
assert.throws(()=>api.call('deleteNode',protectedUp,{name:'Manual upstream'}),/referenced by: Proxy group: Scoped/);
const groupUpBase=scopedBase.replace('rules:', 'proxy-providers: {}\nrules:').replace(' - {name: Plain,',' - {name: Upstream, type: select, proxies: [Up]}\n - {name: Plain,');
const protectedGroup=api.call('group',groupUpBase,{oldName:'Scoped',group:{name:'Scoped',type:'select','mclash-chain-upstream':'Upstream'}});
assert.throws(()=>api.call('deleteGroup',protectedGroup,{name:'Upstream'}),/referenced/);
console.log('VMess Host marker compatibility, canonical change comparison and upstream deletion guards passed');
const providerOnly='proxies: []\nproxy-providers: {P: {type: inline, payload: [{name: Remote, type: http, server: 127.0.0.1, port: 8080}]}}\nproxy-groups: [{name: Provider, type: select, proxies: [], use: [P]}]\nrules: ["MATCH,Provider"]\n';
const retainedProvider=api.call('group',providerOnly,{oldName:'Provider',group:{name:'Provider',type:'select',use:['P']},includeDirect:false,includeReject:false});
assert.deepEqual(api.call('summary',retainedProvider).groups[0].use,['P']);
const dependencyBase=`proxies: [{name: Target, type: http, server: 127.0.0.1, port: 8080}]
proxy-groups: [{name: Route, type: select, proxies: [Target]}]
rules: ["MATCH,DIRECT"]
`;
const dependencyCases=[
 ['DNS','dns: {enable: false, nameserver: ["https://dns.example/Route#Route&h3=true"]}\n'],
 ['Rule provider','rule-providers: {R: {type: http, behavior: domain, url: "https://rules.example/Route", path: ./Route.yaml, proxy: Route}}\n'],
 ['Proxy provider','proxy-providers: {P: {type: http, url: "https://nodes.example/Route", path: ./Route.yaml, proxy: Route}}\n'],
 ['Proxy provider','proxy-providers: {P: {type: inline, payload: [], override: {dialer-proxy: Route}}}\n'],
 ['Proxy provider','proxy-providers: {P: {type: inline, payload: [{name: Inline, type: http, server: 127.0.0.1, port: 18080, dialer-proxy: Route}]}}\n'],
 ['Listener','listeners: [{name: Inbound, type: mixed, port: 18080, proxy: Route}]\n']
];
for(const [kind,extra] of dependencyCases) {
 const profile=dependencyBase+extra;
 assert.ok(api.call('groupReferences',profile,{name:'Route'}).some(r=>r.kind===kind));
 assert.throws(()=>api.call('deleteGroup',profile,{name:'Route'}),/referenced/);
 const renamed=api.call('group',profile,{oldName:'Route',group:{name:'Next',type:'select'}});
 assert.deepEqual(api.call('groupReferences',renamed,{name:'Route'}),[]);
 assert.ok(api.call('groupReferences',renamed,{name:'Next'}).some(r=>r.kind===kind));
 if(extra.includes('https://')) assert.ok(renamed.includes('/Route'),'URL paths must not change');
}
const encodedDns=dependencyBase+'dns: {enable: false, nameserver: ["https://dns.example/dns-query#%52oute&h3=true"], nameserver-policy: {"Route.example": ["https://Route.example/dns-query#Other"]}}\n';
const encodedRenamed=api.call('group',encodedDns,{oldName:'Route',group:{name:'Next route',type:'select'}});
assert.match(encodedRenamed,/#Next%20route&h3=true/);assert.match(encodedRenamed,/Route\.example/);
assert.deepEqual(api.call('groupReferences',encodedRenamed,{name:'Route'}),[]);
const unrelatedDns=dependencyBase+'dns: {enable: false, nameserver: ["https://Route.example/dns-query#RouteElse"]}\n';
assert.deepEqual(api.call('groupReferences',unrelatedDns,{name:'Route'}),[]);
assert.ok(!api.call('summary',api.call('deleteGroup',unrelatedDns,{name:'Route'})).groups.length);
console.log('DNS/provider/listener dependency guards and exact rename propagation passed');
const pendingReferences=dependencyBase+'# Mclash rule-state: '+JSON.stringify({rules:[{text:'DOMAIN,example.org,Route',enabled:false},{text:'MATCH,DIRECT',enabled:true}],providers:{Pending:{type:'http',behavior:'domain',url:'https://rules.example/Route',path:'./Route.yaml',proxy:'Route','mclash-disabled':true}}})+'\n';
assert.throws(()=>api.call('deleteGroup',pendingReferences,{name:'Route'}),/referenced/);
const pendingRenamed=api.call('group',pendingReferences,{oldName:'Route',group:{name:'Next',type:'select'}});
assert.equal(api.call('summary',pendingRenamed).allProviders.Pending.proxy,'Next');
assert.equal(api.call('summary',pendingRenamed).ruleState.rules[0].text,'DOMAIN,example.org,Next');
assert.deepEqual(api.call('groupReferences',pendingRenamed,{name:'Route'}),[]);
const inactiveSource=api.call('network',dependencyBase,{mode:'none',interfaces:['br-lan'],access:['192.168.1.0/24'],accessSubRules:{'192.168.1.0/24':['MATCH,Route']}});
assert.ok(api.call('groupReferences',inactiveSource,{name:'Route'}).some(r=>r.kind==='Source rules'&&r.name==='192.168.1.0/24'));
assert.throws(()=>api.call('deleteGroup',inactiveSource,{name:'Route'}),/referenced/);
const renamedSource=api.call('group',inactiveSource,{oldName:'Route',group:{name:'Next',type:'select'}});
assert.equal(api.call('summary',renamedSource).network.accessSubRules['192.168.1.0/24'][0],'MATCH,Next');
const ruleSetSources=api.call('network',defaultImported,{mode:'tproxy',interfaces:['br-lan'],access:['192.168.1.128/25'],accessSubRules:{'192.168.1.128/25':['RULE-SET,geosite-netflix,DIRECT','MATCH,DIRECT']}});
assert.ok(api.call('summary',ruleSetSources).providers['geosite-netflix']);
const renameSet=api.call('provider',ruleSetSources,{oldName:'geosite-netflix',name:'netflix-new',provider:api.call('summary',ruleSetSources).providers['geosite-netflix']});
assert.equal(api.call('summary',renameSet).network.accessSubRules['192.168.1.128/25'][0],'RULE-SET,netflix-new,DIRECT');
let sourceManual=api.call('saveNode',scopedBase,{node:{name:'Editable source',type:'http',server:'127.0.0.1',port:18888}});
const sourceOriginal=api.call('readNode',sourceManual,{name:'Editable source'});
sourceManual=api.call('network',sourceManual,{mode:'tproxy',interfaces:['br-lan'],access:['192.168.1.128/25'],accessSubRules:{'192.168.1.128/25':['MATCH,Editable source']}});
sourceManual=api.call('saveNode',sourceManual,{original:sourceOriginal,node:{...sourceOriginal,name:'Source renamed'}});
assert.equal(api.call('summary',sourceManual).network.accessSubRules['192.168.1.128/25'][0],'MATCH,Source renamed');
assert.equal(api.call('summary','# Mclash \u4ee3\u7406\u7ec4 IP \u7b5b\u9009: {"Filtered":"ipv4"}\n'+ipBase).ipFilters.Filtered,'ipv4');
{
 const delayed=api.call('network',base,{...network,bootDelay:60});
 assert.equal(api.call('summary',delayed).network.bootDelay,60);
 const refreshedDelay=api.call('subscription',delayed,{template:base,sources:[subscription],refresh:true});
 assert.equal(api.call('summary',refreshedDelay).network.bootDelay,60);
 const resetDelay=api.call('resetSubscription',delayed,{template:base});
 assert.equal(api.call('summary',resetDelay).network.bootDelay,60);
 const disabledDelay=api.call('network',delayed,{...network,bootDelay:0});
 assert.equal(api.call('summary',disabledDelay).network.bootDelay,undefined);
 for (const invalid of [-1,3601,1.5,'60',true]) {
  assert.throws(()=>api.call('network',base,{...network,bootDelay:invalid}),/Boot delay/);
 }
 const resetTpl='# Mclash group-direct: {"🌍 Foreign":false}\nproxy-groups:\n  - {name: 🚀 Domestic, type: select, url: http://connect.rom.miui.com/generate_24, proxies: [DIRECT]}\n  - {name: 🌍 Foreign, type: select, url: https://www.gstatic.com/generate_204, proxies: [DIRECT]}\n';
 const cleanBase=base.replace(/sub-rules:[\s\S]*$/,'');
 let customGroups=api.call('group',cleanBase,{oldName:null,group:{name:'ExtraA',type:'select'},filter:'KR',ipFilter:'ipv4',includeDirect:true,includeReject:true});
 customGroups=api.call('group',customGroups,{oldName:null,group:{name:'ExtraB',type:'url-test',url:'https://www.gstatic.com/generate_204',interval:300,timeout:5000,lazy:true,tolerance:50},filter:'',includeDirect:false});
 customGroups=api.call('group',customGroups,{oldName:'🚀 Domestic',group:{name:'🚀 Domestic',type:'url-test',url:'https://custom.example/check',interval:120,timeout:5000,lazy:true,tolerance:50},filter:'Shanghai',includeDirect:false});
 customGroups=api.call('rules',customGroups,{rules:['DOMAIN,example.org,ExtraA','MATCH,DIRECT']});
 assert.throws(()=>api.call('resetGroups',customGroups,{template:resetTpl}),/custom.*Rules|ExtraA.*Rules/);
 assert.throws(()=>api.call('resetGroups',base,{template:resetTpl}),/custom.*Sub-rules: extra/);
 customGroups=api.call('rules',customGroups,{rules:['MATCH,DIRECT']});
 const resetOut=api.call('resetGroups',customGroups,{template:resetTpl});
 const rs=api.call('summary',resetOut);
 assert.deepEqual(rs.groups.map(g=>g.name),['🚀 Domestic','🌍 Foreign']);
 assert.equal(rs.groups[0].type,'select');
 assert.equal(rs.groups[0].url,'http://connect.rom.miui.com/generate_24');
 assert.deepEqual(rs.groups[0].proxies,['DIRECT','Shanghai-ws','KR-http','KR-vless']);
 assert.deepEqual(rs.groups[1].proxies,['Shanghai-ws','KR-http','KR-vless']);
 assert.deepEqual(rs.direct,{'🌍 Foreign':false});
 assert.deepEqual(rs.reject,{});
 assert.deepEqual(rs.ipFilters,{});
 assert.deepEqual(rs.filters,{'🚀 Domestic':'','🌍 Foreign':''});
 const emptyNodes='# Mclash group-direct: {"🌍 Foreign":false}\nproxies: []\nproxy-groups:\n  - {name: 🚀 Domestic, type: url-test, proxies: [DIRECT]}\n  - {name: 🌍 Foreign, type: select, proxies: [DIRECT]}\n  - {name: Unused, type: select, proxies: [DIRECT]}\nrules: [MATCH,DIRECT]\n';
 const emptyReset=api.call('resetGroups',emptyNodes,{template:resetTpl});
 assert.deepEqual(api.call('summary',emptyReset).groups.map(g=>g.name),['🚀 Domestic','🌍 Foreign']);
 assert.deepEqual(api.call('summary',emptyReset).direct,{'🌍 Foreign':false});
 const withLegacy='# Mclash chain-groups: {"🔗 Proxy chain":["Shanghai-ws"]}\n'+customGroups.replace('proxy-groups:','proxy-groups:\n  - {name: "🔗 Proxy chain", type: select, proxies: [Shanghai-ws]}');
 const legacyReset=api.call('resetGroups',withLegacy,{template:resetTpl});
 assert.deepEqual(api.call('summary',legacyReset).managedGroups,['🔗 Proxy chain']);
 assert.ok(api.call('summary',legacyReset).groups.some(g=>g.name==='🔗 Proxy chain'));
 console.log('Boot delay validation and resetGroups checks passed');
}
{
 const ruleStateLine='# Mclash rule-state: '+JSON.stringify({rules:[{text:'RULE-SET,used-set,DIRECT',enabled:true},{text:'MATCH,DIRECT',enabled:true}],providers:{'used-set':{type:'inline',behavior:'domain',payload:['+.example.org']},'unused-set':{type:'inline',behavior:'domain',payload:['+.unused.example']}}})+'\n';
 const reviewBase=ruleStateLine+'proxies:\n  - {name: ManualA, type: http, server: 127.0.0.1, port: 18080}\n  - {name: NodeB, type: http, server: 127.0.0.1, port: 18081}\n# Mclash manual-nodes: ["ManualA"]\nproxy-groups: [{name: 🚀 Domestic, type: select, proxies: [DIRECT, ManualA, NodeB]}]\nrule-providers:\n  used-set: {type: inline, behavior: domain, payload: [+.example.org]}\n  unused-set: {type: inline, behavior: domain, payload: [+.unused.example]}\nrules:\n  - RULE-SET,used-set,DIRECT\n  - MATCH,DIRECT\n';
 const nodePolicyOnly=api.call('network',reviewBase,{mode:'tproxy',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.10'],accessPolicies:{'192.168.1.10':'ManualA'}});
 assert.equal(api.call('summary',nodePolicyOnly).rules.length,2);
 assert.match(nodePolicyOnly,/rules:\n  - 'SRC-IP-CIDR,192\.168\.1\.10\/32,ManualA'/);
 const editedProvider=api.call('provider',nodePolicyOnly,{oldName:'used-set',name:'used-set',provider:{type:'inline',behavior:'domain',payload:['+.changed.example']}});
 assert.match(editedProvider,/rules:\n  - 'SRC-IP-CIDR,192\.168\.1\.10\/32,ManualA'\n  - 'RULE-SET,used-set,DIRECT'\n  - 'MATCH,DIRECT'/,'editing provider preserves SRC-IP-CIDR rule priority');
 const renamedProvider=api.call('provider',editedProvider,{oldName:'used-set',name:'used-renamed',provider:{type:'inline',behavior:'domain',payload:['+.changed.example']}});
 assert.match(renamedProvider,/rules:\n  - 'SRC-IP-CIDR,192\.168\.1\.10\/32,ManualA'\n  - 'RULE-SET,used-renamed,DIRECT'\n  - 'MATCH,DIRECT'/,'renaming provider preserves SRC-IP-CIDR rule priority');
 const mixedCapture=api.call('network',reviewBase,{mode:'tproxy',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.10','192.168.1.20'],accessPolicies:{'192.168.1.10':'ManualA'},accessSubRules:{'192.168.1.20':['RULE-SET,used-set,DIRECT','MATCH,NodeB']}});
 const afterDeleteUnused=api.call('deleteProvider',mixedCapture,{name:'unused-set'});
 assert.match(afterDeleteUnused,/rules:\n  - 'SRC-IP-CIDR,192\.168\.1\.10\/32,ManualA'\n  - 'SUB-RULE,\(SRC-IP-CIDR,192\.168\.1\.20\/32\),mclash-source-1'\n  - 'RULE-SET,used-set,DIRECT'\n  - 'MATCH,DIRECT'/,'deleting unused provider preserves SRC-IP-CIDR and SUB-RULE entries');
 assert.match(afterDeleteUnused,/mclash-source-1:/,'sub-rules definition remains after deleting unused provider');
 const disabledCapture=api.call('network',reviewBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.50','192.168.1.60'],accessSubRules:{'192.168.1.50':['DOMAIN,blocked.example,ManualA,no-resolve','RULE-SET,unused-set,DIRECT','MATCH,DIRECT'],'192.168.1.60':['AND,((RULE-SET, unused-set),(DST-PORT,443)),ManualA','MATCH,DIRECT']}});
 assert.throws(()=>api.call('deleteNode',disabledCapture,{name:'ManualA'}),/source rules: 192\.168\.1\.50, 192\.168\.1\.60/);
 assert.throws(()=>api.call('deleteProvider',disabledCapture,{name:'unused-set'}),/source rules: 192\.168\.1\.50, 192\.168\.1\.60/);
 // Issue 2: deleteNode also guards accessPolicies (global via node) alone and combined with accessSubRules when capture is disabled.
 const policyOnlyDisabled=api.call('network',reviewBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.40'],accessPolicies:{'192.168.1.40':'ManualA'}});
 assert.throws(()=>api.call('deleteNode',policyOnlyDisabled,{name:'ManualA'}),/global via node: 192\.168\.1\.40/);
 const bothDisabled=api.call('network',reviewBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.40','192.168.1.50'],accessPolicies:{'192.168.1.40':'ManualA'},accessSubRules:{'192.168.1.50':['MATCH,ManualA']}});
 assert.throws(()=>api.call('deleteNode',bothDisabled,{name:'ManualA'}),/global via node: 192\.168\.1\.40; source rules: 192\.168\.1\.50/);
 // Issue 3: disabling a rule provider while referenced by saved accessSubRules (even with capture disabled) is blocked, and stays disabled after rebuilds once cleared.
 assert.throws(()=>api.call('provider',disabledCapture,{oldName:'unused-set',name:'unused-set',provider:{type:'inline',behavior:'domain',payload:['+.unused.example'],'mclash-disabled':true}}),/source rules: 192\.168\.1\.50, 192\.168\.1\.60/);
 const clearedRefs=api.call('network',disabledCapture,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.50'],accessSubRules:{'192.168.1.50':['MATCH,DIRECT']}});
 const disabledProvider=api.call('provider',clearedRefs,{oldName:'unused-set',name:'unused-set',provider:{type:'inline',behavior:'domain',payload:['+.unused.example'],'mclash-disabled':true}});
 assert.ok(!('unused-set' in api.call('summary',disabledProvider).providers));
 assert.equal(api.call('summary',disabledProvider).allProviders['unused-set']['mclash-disabled'],true);
 const rebuiltAfterDisable=api.call('network',api.call('ruleEntries',disabledProvider,{entries:api.call('summary',disabledProvider).ruleState.rules}),{mode:'tproxy',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.50'],accessSubRules:{'192.168.1.50':['MATCH,DIRECT']}});
 assert.ok(!('unused-set' in api.call('summary',rebuiltAfterDisable).providers),'disabled provider must remain disabled after config rebuild');
 assert.equal(api.call('summary',rebuiltAfterDisable).allProviders['unused-set']['mclash-disabled'],true);
 const deletedNode=api.call('deleteNode',clearedRefs,{name:'ManualA'});
 assert.ok(!api.call('summary',deletedNode).manualNodes.includes('ManualA'));
 const deletedProvider=api.call('deleteProvider',deletedNode,{name:'unused-set'});
 assert.ok(!('unused-set' in api.call('summary',deletedProvider).allProviders));
 // Issue 4: renaming an in-use rule provider updates enabled and disabled rules in-place without reordering interleaved entries.
 const interleavedState=JSON.stringify({rules:[
  {text:'RULE-SET,alpha,ManualA',enabled:true},
  {text:'RULE-SET,alpha,NodeB',enabled:false},
  {text:'DOMAIN,mid.example,DIRECT',enabled:true},
  {text:'AND,((RULE-SET, alpha),(DST-PORT,443)),ManualA',enabled:false},
  {text:'MATCH,DIRECT',enabled:true}
 ],providers:{alpha:{type:'inline',behavior:'domain',payload:['+.mid.example']}}});
 const interleavedBase='# Mclash rule-state: '+interleavedState+'\nproxies:\n  - {name: ManualA, type: http, server: 127.0.0.1, port: 18080}\n  - {name: NodeB, type: http, server: 127.0.0.1, port: 18081}\nproxy-groups: []\nrule-providers:\n  alpha: {type: inline, behavior: domain, payload: [+.mid.example]}\nrules:\n  - RULE-SET,alpha,ManualA\n  - DOMAIN,mid.example,DIRECT\n  - MATCH,DIRECT\n';
 const renamedInterleaved=api.call('provider',interleavedBase,{oldName:'alpha',name:'alpha-renamed',provider:{type:'inline',behavior:'domain',payload:['+.mid.example']}});
 const renamedRules=api.call('summary',renamedInterleaved).ruleState.rules;
 assert.deepEqual(renamedRules,[
  {text:'RULE-SET,alpha-renamed,ManualA',enabled:true},
  {text:'RULE-SET,alpha-renamed,NodeB',enabled:false},
  {text:'DOMAIN,mid.example,DIRECT',enabled:true},
  {text:'AND,((RULE-SET, alpha-renamed),(DST-PORT,443)),ManualA',enabled:false},
  {text:'MATCH,DIRECT',enabled:true}
 ]);
 renamedRules[1].enabled=true;
 const reenabled=api.call('ruleEntries',renamedInterleaved,{entries:renamedRules});
 assert.deepEqual(api.call('summary',reenabled).rules,['RULE-SET,alpha-renamed,ManualA','RULE-SET,alpha-renamed,NodeB','DOMAIN,mid.example,DIRECT','MATCH,DIRECT']);
 console.log('Provider edits preserve SRC-IP-CIDR/SUB-RULE rules, disabled capture guards nodes/providers, and rename keeps interleaved rule order');
}
{
 const dnsRuleState=JSON.stringify({rules:[{text:'DOMAIN,ok.example,DIRECT',enabled:true},{text:'MATCH,DIRECT',enabled:true}],providers:{}});
 const dnsProvidersBase='# Mclash rule-state: '+dnsRuleState+`\ndns:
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
  Audit: {type: inline, behavior: domain, payload: ["+.audit.example"]}
  Another: {type: inline, behavior: domain, payload: ["+.another.example"]}
  AuditExtra: {type: inline, behavior: domain, payload: ["+.extra.example"]}
  Unrelated: {type: inline, behavior: domain, payload: ["+.unrelated.example"]}
rules:
  - DOMAIN,ok.example,DIRECT
  - MATCH,DIRECT
`;
 // Editing ordinary rules or unrelated provider succeeds with comma-separated DNS rule-set refs and fake-ip-filter.
 const afterRuleEdit=api.call('ruleEntries',dnsProvidersBase,{entries:[{text:'DOMAIN,ok2.example,DIRECT',enabled:true},{text:'MATCH,DIRECT',enabled:true}]});
 assert.deepEqual(api.call('summary',afterRuleEdit).rules,['DOMAIN,ok2.example,DIRECT','MATCH,DIRECT']);
 const afterUnrelatedEdit=api.call('provider',afterRuleEdit,{oldName:'Unrelated',name:'Unrelated',provider:{type:'inline',behavior:'domain',payload:['+.changed.example']}});
 assert.ok('Unrelated' in api.call('summary',afterUnrelatedEdit).providers);
 // Disabling or deleting DNS-referenced providers fails explicitly before saving.
 assert.throws(()=>api.call('provider',afterUnrelatedEdit,{oldName:'Audit',name:'Audit',provider:{type:'inline',behavior:'domain',payload:['+.audit.example'],'mclash-disabled':true}}),/referenced by DNS/);
 assert.throws(()=>api.call('deleteProvider',afterUnrelatedEdit,{name:'Another'}),/referenced by DNS/);
 // Renaming Audit -> AuditNew updates only exact Audit tokens, preserves order & upstreams, and leaves AuditExtra untouched.
 const afterRenameAudit=api.call('provider',afterUnrelatedEdit,{oldName:'Audit',name:'AuditNew',provider:{type:'inline',behavior:'domain',payload:['+.audit.example']}});
 const dnsYamlAfterRename=api.call('summary',afterRenameAudit).dnsYaml;
 assert.match(dnsYamlAfterRename,/"rule-set:AuditNew,Another":\n\s+- "?223\.5\.5\.5"?\n\s+"?rule-set:AuditExtra"?:\n\s+- "?8\.8\.8\.8"?/,'nameserver-policy order and upstreams preserved');
 assert.match(dnsYamlAfterRename,/fake-ip-filter:\n\s+- "?\+\.lan"?\n\s+- "rule-set:AuditNew,Another"\n\s+- "?rule-set:AuditExtra"?/,'fake-ip-filter order preserved and AuditExtra untouched');
 // Prefix check: AuditExtra alone must not block deleting/disabling Audit.
 const prefixOnly=dnsProvidersBase.replace(/"rule-set:Audit,Another"/g,'"rule-set:Another"');
 const disabledPrefixAudit=api.call('provider',prefixOnly,{oldName:'Audit',name:'Audit',provider:{type:'inline',behavior:'domain',payload:['+.audit.example'],'mclash-disabled':true}});
 assert.equal(api.call('summary',disabledPrefixAudit).allProviders.Audit['mclash-disabled'],true);
 const deletedPrefixAudit=api.call('deleteProvider',prefixOnly,{name:'Audit'});
 assert.ok(!('Audit' in api.call('summary',deletedPrefixAudit).allProviders));
 // Clearing DNS references allows disabling/deleting the provider.
 const clearedDns=api.call('dns',afterRenameAudit,{yaml:'enhanced-mode: fake-ip\nnameserver: [1.1.1.1]\nfake-ip-filter: ["+.lan"]\nnameserver-policy: {}\n'});
 assert.equal(api.call('summary',api.call('provider',clearedDns,{oldName:'Another',name:'Another',provider:{type:'inline',behavior:'domain',payload:['+.another.example'],'mclash-disabled':true}})).allProviders.Another['mclash-disabled'],true);
 assert.ok(!('Another' in api.call('summary',api.call('deleteProvider',clearedDns,{name:'Another'})).allProviders));
 // Issue 3: nodes/groups literally named __dependency__ or __deleted__ must still be protected.
 const sentinelBase=`# Mclash manual-nodes: ["__dependency__"]
proxies:
  - {name: "__dependency__", type: http, server: 127.0.0.1, port: 18080}
proxy-groups:
  - {name: "__deleted__", type: select, proxies: [DIRECT]}
  - {name: "SafeGroup", type: select, proxies: [DIRECT]}
rules:
  - DOMAIN,sentinel.example,__deleted__
  - MATCH,DIRECT
`;
 const sentinelDisabled=api.call('network',sentinelBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.99'],accessSubRules:{'192.168.1.99':['MATCH,__dependency__']}});
 assert.throws(()=>api.call('deleteNode',sentinelDisabled,{name:'__dependency__'}),/source rules: 192\.168\.1\.99/);
 assert.ok(api.call('groupReferences',sentinelBase,{name:'__deleted__'}).some(r=>r.kind==='Rules'));
 assert.throws(()=>api.call('deleteGroup',sentinelBase,{name:'__deleted__'}),/referenced/);
 const sentinelGroupSub=api.call('network',sentinelBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.88'],accessSubRules:{'192.168.1.88':['MATCH,__deleted__']}});
 assert.ok(api.call('groupReferences',sentinelGroupSub,{name:'__deleted__'}).some(r=>r.kind==='Source rules'&&r.name==='192.168.1.88'));
 const sentinelCleared=api.call('network',sentinelDisabled,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.99'],accessSubRules:{'192.168.1.99':['MATCH,DIRECT']}});
 assert.ok(!api.call('summary',api.call('deleteNode',sentinelCleared,{name:'__dependency__'})).manualNodes.includes('__dependency__'));
 const sentinelGroupCleared=api.call('rules',sentinelBase,{rules:['MATCH,DIRECT']});
 assert.ok(!api.call('summary',api.call('deleteGroup',sentinelGroupCleared,{name:'__deleted__'})).groups.some(g=>g.name==='__deleted__'));
 console.log('DNS comma-separated/fake-ip-filter rule-set refs, exact matching, and sentinel-name dependency checks passed');
}
{
 // Round 4: fake-ip-filter-mode: rule, proxy-server-nameserver-policy, mixed-case RULE-SET, and deleteNode rule guard.
 const r4State=JSON.stringify({rules:[
  {text:'rule-set,Audit,DIRECT',enabled:true},
  {text:'RuLe-SeT,Audit,DIRECT',enabled:false},
  {text:'rule-set,audit,DIRECT',enabled:true},
  {text:'MATCH,DIRECT',enabled:true}
 ],providers:{}});
 const r4Base='# Mclash rule-state: '+r4State+`\ndns:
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
# Mclash manual-nodes: ["RuleNode"]
proxies:
  - {name: RuleNode, type: http, server: 127.0.0.1, port: 18080}
proxy-groups: []
rule-providers:
  Audit: {type: inline, behavior: domain, payload: ["+.audit.example"]}
  audit: {type: inline, behavior: domain, payload: ["+.lower.example"]}
  Another: {type: inline, behavior: domain, payload: ["+.another.example"]}
  AuditExtra: {type: inline, behavior: domain, payload: ["+.extra.example"]}
rules:
  - "rule-set,Audit,DIRECT"
  - "rule-set,audit,DIRECT"
  - "MATCH,DIRECT"
sub-rules:
  custom-sub:
    - "rule-set,Audit,DIRECT"
    - "MATCH,DIRECT"
`;
 const r4Net=api.call('network',r4Base,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.77'],accessSubRules:{'192.168.1.77':['rule-set,Audit,DIRECT','MATCH,DIRECT']}});
 assert.throws(()=>api.call('provider',r4Net,{oldName:'Another',name:'Another',provider:{type:'inline',behavior:'domain',payload:['+.another.example'],'mclash-disabled':true}}),/referenced by DNS/);
 assert.throws(()=>api.call('deleteProvider',r4Net,{name:'Another'}),/referenced by DNS/);
 assert.throws(()=>api.call('deleteProvider',r4Net,{name:'Audit'}),/source rules: 192\.168\.1\.77|referenced/);
 const r4Renamed=api.call('provider',r4Net,{oldName:'Audit',name:'AuditNew',provider:{type:'inline',behavior:'domain',payload:['+.audit.example']}});
 const r4Dns=api.call('summary',r4Renamed).dnsYaml;
 assert.match(r4Dns,/fake-ip-filter:\n\s+- "?RULE-SET,AuditNew,real-ip"?\n\s+- "?rule-set,Another,fake-ip"?\n\s+- "?RULE-SET,AuditExtra,real-ip"?\n\s+- "?MATCH,fake-ip"?/);
 assert.match(r4Dns,/proxy-server-nameserver-policy:\n\s+"rule-set:AuditNew,Another":\n\s+- "?https:\/\/dns\.alidns\.com\/dns-query"?\n\s+"?RULE-SET:AuditExtra"?:\n\s+- "?https:\/\/doh\.pub\/dns-query"?/);
 assert.deepEqual(api.call('summary',r4Renamed).ruleState.rules,[
  {text:'rule-set,AuditNew,DIRECT',enabled:true},
  {text:'RuLe-SeT,AuditNew,DIRECT',enabled:false},
  {text:'rule-set,audit,DIRECT',enabled:true},
  {text:'MATCH,DIRECT',enabled:true}
 ]);
 assert.equal(api.call('summary',r4Renamed).network.accessSubRules['192.168.1.77'][0],'rule-set,AuditNew,DIRECT');
 assert.match(r4Renamed,/custom-sub:\n\s+- "?rule-set,AuditNew,DIRECT"?/);
 // Exact case check: removing lowercase 'audit' from rules allows deleting 'audit' without affecting 'AuditNew'.
 const dropLower=api.call('ruleEntries',r4Renamed,{entries:api.call('summary',r4Renamed).ruleState.rules.filter(e=>e.text!=='rule-set,audit,DIRECT')});
 assert.ok(!('audit' in api.call('summary',api.call('deleteProvider',dropLower,{name:'audit'})).allProviders));
 // Clearing DNS refs for Another allows disabling and deleting it.
 const r4ClearDns=api.call('dns',r4Renamed,{yaml:'enhanced-mode: fake-ip\nfake-ip-filter-mode: rule\nnameserver: [1.1.1.1]\nproxy-server-nameserver: [223.5.5.5]\nfake-ip-filter: ["MATCH,fake-ip"]\nproxy-server-nameserver-policy: {}\n'});
 assert.ok(!('Another' in api.call('summary',api.call('deleteProvider',r4ClearDns,{name:'Another'})).allProviders));
 // Issue 3: deleteNode checks saved ordinary rules (both enabled and disabled).
 const enabledRuleNode=api.call('ruleEntries',r4Base,{entries:[{text:'DOMAIN,active.example,RuleNode',enabled:true},{text:'MATCH,DIRECT',enabled:true}]});
 assert.throws(()=>api.call('deleteNode',enabledRuleNode,{name:'RuleNode'}),/referenced by rules: DOMAIN,active\.example,RuleNode/);
 const disabledRuleNode=api.call('ruleEntries',r4Base,{entries:[{text:'DOMAIN,paused.example,RuleNode',enabled:false},{text:'MATCH,DIRECT',enabled:true}]});
 assert.throws(()=>api.call('deleteNode',disabledRuleNode,{name:'RuleNode'}),/referenced by rules: DOMAIN,paused\.example,RuleNode/);
 const clearedRuleNode=api.call('ruleEntries',disabledRuleNode,{entries:[{text:'DOMAIN,paused.example,DIRECT',enabled:false},{text:'MATCH,DIRECT',enabled:true}]});
 assert.ok(!api.call('summary',api.call('deleteNode',clearedRuleNode,{name:'RuleNode'})).manualNodes.includes('RuleNode'));
 console.log('DNS rule-mode/proxy-server policy, mixed-case RULE-SET, and deleteNode rule-state guards passed');
}
{
 // Round 5: SUB-RULE case-insensitivity, MATCH case-insensitivity, structural RULE-SET parsing, and custom sub-rules node guard.
 const r5Base=`# Mclash manual-nodes: ["SubNode","OnlySection"]
proxies:
  - {name: SubNode, type: http, server: 127.0.0.1, port: 18080}
  - {name: OnlySection, type: http, server: 127.0.0.1, port: 18081}
proxy-groups:
  - {name: SameName, type: select, proxies: [REJECT]}
rules:
  - "sUb-RuLe,(DOMAIN,ok.example),SameName"
  - "sUb-RuLe,(DOMAIN,sec.example),OnlySection"
  - "MATCH,REJECT"
sub-rules:
  SameName:
    - "MATCH,DIRECT"
  OnlySection:
    - "MATCH,DIRECT"
  custom-s:
    - "DOMAIN,s.example,SubNode"
    - "MATCH,DIRECT"
`;
 // Issue 1: renaming group SameName or node OnlySection must never rewrite SUB-RULE/sUb-RuLe target section names.
 const r5GroupRenamed=api.call('group',r5Base,{oldName:'SameName',group:{name:'RenamedGroup',type:'select'}});
 assert.match(r5GroupRenamed,/sUb-RuLe,\(DOMAIN,ok\.example\),SameName/,'sUb-RuLe section target must stay SameName');
 const r5NodeRenamed=api.call('saveNode',r5Base,{original:api.call('readNode',r5Base,{name:'OnlySection'}),node:{...api.call('readNode',r5Base,{name:'OnlySection'}),name:'OnlySectionNew'}});
 assert.match(r5NodeRenamed,/sUb-RuLe,\(DOMAIN,sec\.example\),OnlySection/,'sUb-RuLe section target must not rename with manual node');
 // Issue 2: case-insensitive MATCH in ruleEntries and accessSubRules.
 const r5MatchState='# Mclash rule-state: '+JSON.stringify({rules:[{text:'DOMAIN,rule-set,DIRECT',enabled:true},{text:'mAtCh,DIRECT',enabled:true}],providers:{}})+'\nproxies: []\nproxy-groups: []\nrules:\n  - DOMAIN,rule-set,DIRECT\n  - mAtCh,DIRECT\n';
 const r5Reordered=api.call('ruleEntries',r5MatchState,{entries:[{text:'mAtCh,DIRECT',enabled:false},{text:'DOMAIN,rule-set,DIRECT',enabled:true}]});
 assert.deepEqual(api.call('summary',r5Reordered).ruleState.rules,[{text:'DOMAIN,rule-set,DIRECT',enabled:true},{text:'mAtCh,DIRECT',enabled:true}]);
 const r5SourceMatch=api.call('network',r5Base,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.10'],accessSubRules:{'192.168.1.10':['DOMAIN,a.example,DIRECT','mAtCh,DIRECT']}});
 assert.deepEqual(api.call('summary',r5SourceMatch).network.accessSubRules['192.168.1.10'],['DOMAIN,a.example,DIRECT','mAtCh,DIRECT']);
 assert.throws(()=>api.call('network',r5Base,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.10'],accessSubRules:{'192.168.1.10':['mAtCh,DIRECT','DOMAIN,a.example,DIRECT']}}),/MATCH/);
 assert.throws(()=>api.call('network',r5Base,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.10'],accessSubRules:{'192.168.1.10':['MATCH,DIRECT','mAtCh,DIRECT']}}),/MATCH/);
 // Issue 3: DOMAIN,rule-set,DIRECT must not treat DIRECT as a rule provider; nested/SUB-RULE RULE-SET conditions still match/rename accurately.
 const r5RuleSet='# Mclash rule-state: '+JSON.stringify({rules:[
  {text:'DOMAIN,rule-set,DIRECT',enabled:true},
  {text:'AND,((DOMAIN,rule-set),(DST-PORT,443)),DIRECT',enabled:true},
  {text:'AND,((NETWORK,UDP),(NOT,((RuLe-SeT, Audit )))),REJECT',enabled:false},
  {text:'SUB-RULE,(rule-set,Audit),my-sub',enabled:true},
  {text:'MATCH,DIRECT',enabled:true}
 ],providers:{Audit:{type:'inline',behavior:'domain',payload:['+.audit.example']}}})+`\nproxies: []\nproxy-groups: []\nrule-providers:\n  Audit: {type: inline, behavior: domain, payload: ["+.audit.example"]}\n  DIRECT: {type: inline, behavior: domain, payload: ["+.fake.example"]}\nrules:\n  - DOMAIN,rule-set,DIRECT\n  - "AND,((DOMAIN,rule-set),(DST-PORT,443)),DIRECT"\n  - "SUB-RULE,(rule-set,Audit),my-sub"\n  - MATCH,DIRECT\nsub-rules:\n  my-sub:\n    - MATCH,DIRECT\n`;
 const r5NoFalseBlock=api.call('deleteProvider',r5RuleSet,{name:'DIRECT'});
 assert.ok(!('DIRECT' in api.call('summary',r5NoFalseBlock).allProviders),'DOMAIN,rule-set,DIRECT must not block deleting provider DIRECT');
 const r5RenamedSet=api.call('provider',r5NoFalseBlock,{oldName:'Audit',name:'AuditNew',provider:{type:'inline',behavior:'domain',payload:['+.audit.example']}});
 assert.deepEqual(api.call('summary',r5RenamedSet).ruleState.rules,[
  {text:'DOMAIN,rule-set,DIRECT',enabled:true},
  {text:'AND,((DOMAIN,rule-set),(DST-PORT,443)),DIRECT',enabled:true},
  {text:'AND,((NETWORK,UDP),(NOT,((RuLe-SeT, AuditNew )))),REJECT',enabled:false},
  {text:'SUB-RULE,(rule-set,AuditNew),my-sub',enabled:true},
  {text:'MATCH,DIRECT',enabled:true}
 ]);
 // Issue 4: deleteNode blocks custom sub-rules referencing SubNode, does not confuse OnlySection section name, and allows deletion once cleared.
 assert.throws(()=>api.call('deleteNode',r5Base,{name:'SubNode'}),/sub-rules: custom-s: DOMAIN,s\.example,SubNode/);
 assert.ok(!api.call('summary',api.call('deleteNode',r5Base,{name:'OnlySection'})).manualNodes.includes('OnlySection'),'SUB-RULE section name must not block deleting node');
 const r5ClearedSub=r5Base.replace('DOMAIN,s.example,SubNode','DOMAIN,s.example,DIRECT');
 assert.ok(!api.call('summary',api.call('deleteNode',r5ClearedSub,{name:'SubNode'})).manualNodes.includes('SubNode'));
 console.log('Round 5 checks passed: SUB-RULE rename isolation, mixed-case MATCH, structural RULE-SET parsing, and custom sub-rules deleteNode guard');
}
{
 // Round 6: preserve proxy-providers/use on refresh, position-aware src/no-resolve target parsing, and disabled-rule refresh check.
 const r6ProvConfig=`# Mclash group-filters: {"FilteredWithUse":""}
proxies:
  - {name: OldSub, type: http, server: 127.0.0.1, port: 18080}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: ProvNode, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
  - {name: ProviderGroup, type: select, proxies: [], use: [UserProv]}
  - {name: FilteredWithUse, type: select, proxies: [], use: [UserProv]}
rules:
  - MATCH,ProviderGroup
`;
 const r6Download=`proxies:
  - {name: SubA, type: http, server: 127.0.0.1, port: 18083}
proxy-providers:
  SubProv:
    type: inline
    payload:
      - {name: Bogus, type: http, server: 127.0.0.1, port: 18084}
proxy-groups:
  - {name: SubGroup, type: select, proxies: [SubA]}
`;
 const r6Refreshed=api.call('subscription',r6ProvConfig,{template:base,sources:[r6Download],refresh:true});
 assert.match(r6Refreshed,/UserProv:/,'user proxy-providers retained on refresh');
 assert.doesNotMatch(r6Refreshed,/SubProv:|SubGroup:/,'downloaded proxy-providers and groups ignored');
 const r6Groups=api.call('summary',r6Refreshed).groups;
 assert.deepEqual(r6Groups.find(g=>g.name==='ProviderGroup').use,['UserProv']);
 assert.deepEqual(r6Groups.find(g=>g.name==='ProviderGroup').proxies,[]);
 assert.deepEqual(r6Groups.find(g=>g.name==='FilteredWithUse').use,['UserProv']);
 assert.ok(api.call('summary',r6Refreshed).nodes.includes('SubA'));
 // Issue 2: policy targets named src / no-resolve vs trailing options, and domain matching group name example.test.
 const r6RuleState=JSON.stringify({rules:[
  {text:'DOMAIN,example.test,src',enabled:true},
  {text:'dOmAiN,example.test,no-resolve',enabled:true},
  {text:'IP-CIDR,1.2.3.0/24,src,no-resolve',enabled:true},
  {text:'AND,((DOMAIN,example.test),(DST-PORT,443)),src',enabled:true},
  {text:'MATCH,DIRECT',enabled:true}
 ],providers:{}});
 const r6TargetBase='# Mclash rule-state: '+r6RuleState+`\nproxies: []
proxy-groups:
  - {name: src, type: select, proxies: [DIRECT]}
  - {name: no-resolve, type: select, proxies: [DIRECT]}
  - {name: example.test, type: select, proxies: [REJECT]}
rules:
  - "DOMAIN,example.test,src"
  - "dOmAiN,example.test,no-resolve"
  - "IP-CIDR,1.2.3.0/24,src,no-resolve"
  - "AND,((DOMAIN,example.test),(DST-PORT,443)),src"
  - "MATCH,DIRECT"
`;
 assert.deepEqual(api.call('groupReferences',r6TargetBase,{name:'example.test'}),[],'domain payload must not count as group reference');
 const r6RenamedDomainGroup=api.call('group',r6TargetBase,{oldName:'example.test',group:{name:'RenamedDomain',type:'select'}});
 assert.deepEqual(api.call('summary',r6RenamedDomainGroup).rules,[
  'DOMAIN,example.test,src',
  'dOmAiN,example.test,no-resolve',
  'IP-CIDR,1.2.3.0/24,src,no-resolve',
  'AND,((DOMAIN,example.test),(DST-PORT,443)),src',
  'MATCH,DIRECT'
 ],'renaming group example.test must not rewrite rule domain payload');
 assert.ok(api.call('groupReferences',r6TargetBase,{name:'src'}).some(r=>r.kind==='Rules'));
 assert.throws(()=>api.call('deleteGroup',r6TargetBase,{name:'src'}),/referenced/);
 const r6RenamedSrc=api.call('group',r6TargetBase,{oldName:'src',group:{name:'SrcNew',type:'select'}});
 assert.deepEqual(api.call('summary',r6RenamedSrc).rules,[
  'DOMAIN,example.test,SrcNew',
  'dOmAiN,example.test,no-resolve',
  'IP-CIDR,1.2.3.0/24,SrcNew,no-resolve',
  'AND,((DOMAIN,example.test),(DST-PORT,443)),SrcNew',
  'MATCH,DIRECT'
 ],'renaming policy src updates target positions only and preserves trailing no-resolve');
 const r6SourceOk=api.call('network',r6TargetBase,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.33'],accessSubRules:{'192.168.1.33':['DOMAIN,example.test,src','MATCH,DIRECT']}});
 assert.deepEqual(api.call('summary',r6SourceOk).network.accessSubRules['192.168.1.33'],['DOMAIN,example.test,src','MATCH,DIRECT']);
 assert.throws(()=>api.call('network',r6RenamedSrc,{mode:'none',interfaces:['br-lan'],lan:false,router:false,ipv6:false,access:['192.168.1.33'],accessSubRules:{'192.168.1.33':['DOMAIN,example.test,src','MATCH,DIRECT']}}),/target does not exist/);
 // Issue 3: subscription refresh blocks removing a node still referenced by a disabled rule in rule-state.
 const r6DisabledState=JSON.stringify({rules:[{text:'DOMAIN,removed.example,OldSub',enabled:false},{text:'MATCH,DIRECT',enabled:true}],providers:{}});
 const r6DisabledBase='# Mclash rule-state: '+r6DisabledState+`\nproxies:
  - {name: OldSub, type: http, server: 127.0.0.1, port: 18080}
proxy-groups:
  - {name: 🚀 Domestic, type: select, proxies: [DIRECT, OldSub]}
rules:
  - MATCH,DIRECT
`;
 assert.throws(()=>api.call('subscription',r6DisabledBase,{template:base,sources:[r6Download],refresh:true}),/OldSub.*disabled rule DOMAIN,removed\.example,OldSub/);
 const r6DisabledCleared=api.call('ruleEntries',r6DisabledBase,{entries:[{text:'DOMAIN,removed.example,DIRECT',enabled:false},{text:'MATCH,DIRECT',enabled:true}]});
 const r6DisabledRefreshed=api.call('subscription',r6DisabledCleared,{template:base,sources:[r6Download],refresh:true});
 assert.ok(api.call('summary',r6DisabledRefreshed).nodes.includes('SubA'));
 assert.ok(!api.call('summary',r6DisabledRefreshed).nodes.includes('OldSub'));
 console.log('Round 6 checks passed: proxy-providers/use retention, position-aware src/no-resolve targets, and disabled-rule refresh guard');
}
{
 // Round 7: include-all-providers refresh retention, dynamic-source deleteNode retention,
 // and MATCH trailing modifier / DOMAIN-REGEX target recognition on group rename.
 const r7Sub=`proxies:
  - {name: SubA, type: http, server: 127.0.0.1, port: 18083}
proxy-providers:
  SubProv:
    type: inline
    payload:
      - {name: Bogus, type: http, server: 127.0.0.1, port: 18084}
proxy-groups:
  - {name: SubGroup, type: select, proxies: [SubA]}
`;
 // Issue 1a: unfiltered include-all-providers group (no proxies, no use) survives refresh without DIRECT.
 const r7NoFilterCfg=`proxies:
  - {name: OldSub, type: http, server: 127.0.0.1, port: 18080}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: ProvNode, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
  - {name: AllProvNoFilter, type: select, include-all-providers: true}
rules:
  - MATCH,AllProvNoFilter
`;
 const r7NoFilterRefreshed=api.call('subscription',r7NoFilterCfg,{template:base,sources:[r7Sub],refresh:true});
 assert.match(r7NoFilterRefreshed,/UserProv:/,'user proxy-providers retained on refresh');
 assert.doesNotMatch(r7NoFilterRefreshed,/SubProv:|SubGroup:/,'downloaded providers and groups ignored');
 const r7NoFilterGroup=api.call('summary',r7NoFilterRefreshed).groups.find(g=>g.name==='AllProvNoFilter');
 assert.equal(r7NoFilterGroup['include-all-providers'],true);
 assert.equal(r7NoFilterGroup.proxies,undefined,'unfiltered include-all-providers group must not get DIRECT proxies');
 assert.ok(api.call('summary',r7NoFilterRefreshed).nodes.includes('SubA'));

 // Issue 1b: filtered include-all-providers group (both absent proxies and explicit proxies with non-matching regex).
 const r7FilteredCfg=`# Mclash group-filters: {"AllProvFiltered":"^NO_MATCH$","AllProvExplicit":"^NO_MATCH$","AllProvMatched":"^SubA$"}
proxies:
  - {name: OldSub, type: http, server: 127.0.0.1, port: 18080}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: ProvNode, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
  - {name: AllProvFiltered, type: select, include-all-providers: true}
  - {name: AllProvExplicit, type: select, proxies: [OldSub], include-all-providers: true}
  - {name: AllProvMatched, type: select, include-all-providers: true}
rules:
  - MATCH,AllProvFiltered
`;
 const r7FilteredRefreshed=api.call('subscription',r7FilteredCfg,{template:base,sources:[r7Sub],refresh:true});
 assert.match(r7FilteredRefreshed,/UserProv:/);
 assert.doesNotMatch(r7FilteredRefreshed,/SubProv:|SubGroup:/);
 const r7FilteredGroups=api.call('summary',r7FilteredRefreshed).groups;
 const r7Fg=r7FilteredGroups.find(g=>g.name==='AllProvFiltered');
 const r7Eg=r7FilteredGroups.find(g=>g.name==='AllProvExplicit');
 const r7Mg=r7FilteredGroups.find(g=>g.name==='AllProvMatched');
 assert.equal(r7Fg['include-all-providers'],true);
 assert.equal(r7Fg.proxies,undefined,'filtered include-all-providers group without proxies stays without DIRECT');
 assert.equal(r7Eg['include-all-providers'],true);
 assert.deepEqual(r7Eg.proxies,[],'filtered include-all-providers group with explicit proxies stays empty, not DIRECT');
 assert.equal(r7Mg['include-all-providers'],true);
 assert.deepEqual(r7Mg.proxies,['SubA'],'matching filter adds matched node while keeping include-all-providers');

 // Issue 1c: fresh import (previousConfig == null) keeps node-only behavior and drops downloaded providers/groups.
 const r7FreshImport=api.call('subscription','',{template:base,sources:[r7Sub]});
 assert.doesNotMatch(r7FreshImport,/SubProv:|SubGroup:/,'fresh import drops downloaded providers and groups');
 assert.ok(api.call('summary',r7FreshImport).nodes.includes('SubA'));

 // Issue 2: deleteNode keeps dynamic sources without inserting DIRECT, while truly empty groups still fall back to DIRECT.
 const r7DeleteBase=`# Mclash manual-nodes: ["OnlyManual"]
proxies:
  - {name: OnlyManual, type: http, server: 127.0.0.1, port: 18080}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: ProvNode, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
  - {name: UseGroup, type: select, proxies: [OnlyManual], use: [UserProv]}
  - {name: AllProvGroup, type: select, proxies: [OnlyManual], include-all-providers: true}
  - {name: EmptyGroup, type: select, proxies: [OnlyManual]}
rules:
  - MATCH,UseGroup
`;
 const r7AfterDelete=api.call('deleteNode',r7DeleteBase,{name:'OnlyManual'});
 const r7DeleteGroups=api.call('summary',r7AfterDelete).groups;
 assert.deepEqual(r7DeleteGroups.find(g=>g.name==='UseGroup').proxies,[],'use group must stay empty, not DIRECT');
 assert.deepEqual(r7DeleteGroups.find(g=>g.name==='UseGroup').use,['UserProv']);
 assert.deepEqual(r7DeleteGroups.find(g=>g.name==='AllProvGroup').proxies,[],'include-all-providers group must stay empty, not DIRECT');
 assert.equal(r7DeleteGroups.find(g=>g.name==='AllProvGroup')['include-all-providers'],true);
 assert.deepEqual(r7DeleteGroups.find(g=>g.name==='EmptyGroup').proxies,['DIRECT'],'truly empty group keeps DIRECT fallback');

 // Issue 3: renaming Route updates DOMAIN-REGEX with escaped paren, logical AND, and MATCH with trailing modifier,
 // while preserving SUB-RULE section targets and existing src/no-resolve behavior.
 const r7RenameState=JSON.stringify({rules:[
  {text:'DOMAIN-REGEX,^foo\\(bar$,Route',enabled:true},
  {text:'AND,((DOMAIN,ok.example),(DST-PORT,443)),Route',enabled:true},
  {text:'SUB-RULE,(DOMAIN,ok.example),Route',enabled:true},
  {text:'MATCH,Route,no-resolve',enabled:true}
 ],providers:{}});
 const r7RenameBase='# Mclash rule-state: '+r7RenameState+`\nproxies: []
proxy-groups:
  - {name: Route, type: select, proxies: [DIRECT]}
rules:
  - 'DOMAIN-REGEX,^foo\\(bar$,Route'
  - 'AND,((DOMAIN,ok.example),(DST-PORT,443)),Route'
  - 'SUB-RULE,(DOMAIN,ok.example),Route'
  - 'MATCH,Route,no-resolve'
sub-rules:
  Route:
    - 'MATCH,DIRECT'
`;
 const r7Refs=api.call('groupReferences',r7RenameBase,{name:'Route'});
 assert.ok(r7Refs.some(r=>r.kind==='Rules'));
 assert.ok(api.call('groupReferences',`proxies: []\nproxy-groups: [{name: Route, type: select, proxies: [DIRECT]}]\nrules:\n  - 'DOMAIN-REGEX,^foo\\(bar$,Route'\n`,{name:'Route'}).some(r=>r.kind==='Rules'));
 assert.ok(api.call('groupReferences',`proxies: []\nproxy-groups: [{name: Route, type: select, proxies: [DIRECT]}]\nrules:\n  - 'MATCH,Route,no-resolve'\n`,{name:'Route'}).some(r=>r.kind==='Rules'));
 assert.deepEqual(api.call('groupReferences',`proxies: []\nproxy-groups: [{name: Route, type: select, proxies: [DIRECT]}]\nrules:\n  - 'SUB-RULE,(DOMAIN,ok.example),Route'\n  - 'MATCH,DIRECT'\nsub-rules:\n  Route:\n    - 'MATCH,DIRECT'\n`,{name:'Route'}),[],'SUB-RULE section name must not count as group reference');
 const r7Renamed=api.call('group',r7RenameBase,{oldName:'Route',group:{name:'RouteNew',type:'select'}});
 assert.deepEqual(api.call('summary',r7Renamed).rules,[
  'DOMAIN-REGEX,^foo\\(bar$,RouteNew',
  'AND,((DOMAIN,ok.example),(DST-PORT,443)),RouteNew',
  'SUB-RULE,(DOMAIN,ok.example),Route',
  'MATCH,RouteNew,no-resolve'
 ]);
 // Also check lowercase mAtCh with src modifier.
 const r7LowerMatch=api.call('group',r7RenameBase.replace('MATCH,Route,no-resolve','mAtCh,Route,src').replace('MATCH,Route,no-resolve','mAtCh,Route,src'),{oldName:'Route',group:{name:'RouteNew',type:'select'}});
 assert.equal(api.call('summary',r7LowerMatch).rules[3],'mAtCh,RouteNew,src');
 console.log('Round 7 checks passed: include-all-providers refresh, dynamic deleteNode fallback, and DOMAIN-REGEX/MATCH rename target parsing');
}
{
 // Round 8 comprehensive review fixes (Issues 3-10):
 // Issues 3 & 5: include-all, include-all-proxies, include-all-providers, use, native filter, and empty-fallback survive refresh and deleteNode.
 const r8Sub=`proxies:
  - {name: SubJP, type: http, server: 127.0.0.1, port: 18083}
  - {name: SubUS, type: http, server: 127.0.0.1, port: 18084}
proxy-providers:
  SubProv:
    type: inline
    payload:
      - {name: Bogus, type: http, server: 127.0.0.1, port: 18085}
`;
 const r8DynBase=`# Mclash group-filters: {"FilteredAll":"^NO_MATCH$","FilteredUse":"^NO_MATCH$"}
# Mclash manual-nodes: ["LastManual"]
proxies:
  - {name: LastManual, type: http, server: 127.0.0.1, port: 18080}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: JP-Prov, type: http, server: 127.0.0.1, port: 18081}
      - {name: US-Prov, type: http, server: 127.0.0.1, port: 18082}
proxy-groups:
  - {name: FilteredAll, type: select, include-all: true}
  - {name: FilteredUse, type: select, use: [UserProv], filter: "^JP-"}
  - {name: AllProxies, type: select, proxies: [LastManual], include-all-proxies: true}
  - {name: FallbackOnly, type: select, proxies: [LastManual], empty-fallback: REJECT}
  - {name: PlainGroup, type: select, proxies: [LastManual]}
rules:
  - MATCH,FilteredUse
`;
 const r8Refreshed=api.call('subscription',r8DynBase,{template:base,sources:[r8Sub],refresh:true});
 const r8Groups=api.call('summary',r8Refreshed).groups;
 const r8FA=r8Groups.find(g=>g.name==='FilteredAll');
 const r8FU=r8Groups.find(g=>g.name==='FilteredUse');
 const r8AP=r8Groups.find(g=>g.name==='AllProxies');
 const r8FB=r8Groups.find(g=>g.name==='FallbackOnly');
 assert.equal(r8FA['include-all'],true,'include-all survives refresh');
 assert.equal(r8FA.proxies,undefined,'include-all without proxies does not get DIRECT');
 assert.deepEqual(r8FU.use,['UserProv']);
 assert.equal(r8FU.filter,'^JP-','native Mihomo filter survives refresh');
 assert.equal(r8FU.proxies,undefined,'use+filter without proxies does not get DIRECT');
 assert.equal(r8AP['include-all-proxies'],true,'include-all-proxies survives refresh');
 assert.equal(r8FB['empty-fallback'],'REJECT','empty-fallback survives refresh');
 // Delete last manual node from dynamic / empty-fallback groups vs plain group.
 const r8AfterDel=api.call('deleteNode',r8Refreshed,{name:'LastManual'});
 const r8DelGroups=api.call('summary',r8AfterDel).groups;
 assert.deepEqual(r8DelGroups.find(g=>g.name==='AllProxies').proxies,[],'include-all-proxies stays empty, not DIRECT');
 assert.deepEqual(r8DelGroups.find(g=>g.name==='FallbackOnly').proxies,['REJECT'],'empty-fallback group without dynamic source falls back to its empty-fallback policy (REJECT)');
 assert.equal(r8DelGroups.find(g=>g.name==='FallbackOnly')['empty-fallback'],'REJECT');
 assert.deepEqual(r8DelGroups.find(g=>g.name==='PlainGroup').proxies,['DIRECT'],'plain empty group keeps DIRECT fallback');
 // Fresh import still strips template providers, include-all*, filter, empty-fallback.
 const r8Tpl=`proxies: []
proxy-providers:
  TplProv: {type: inline, payload: [{name: P1, type: http, server: 127.0.0.1, port: 18080}]}
proxy-groups:
  - {name: 🚀 Domestic, type: select, proxies: [DIRECT], use: [TplProv], filter: "^JP", include-all: true, empty-fallback: REJECT}
rules: [MATCH,DIRECT]
`;
 const r8Fresh=api.call('subscription','',{template:r8Tpl,sources:[r8Sub]});
 assert.doesNotMatch(r8Fresh,/TplProv:|use:|filter:|include-all:|empty-fallback:/,'fresh import drops template dynamic fields and keeps node-only behavior');

 // Issue 4: addNode, editing manual node (refreshIpFilteredGroups), and editing one group's filter preserve other groups' provider sources.
 const r8AddBase=`# Mclash group-filters: {"G1":"^SubJP$","G2":"^NO_MATCH$"}
# Mclash group-ip-filters: {"G1":"ipv4"}
# Mclash manual-nodes: ["M1"]
proxies:
  - {name: M1, type: http, server: 127.0.0.1, port: 18080}
  - {name: SubJP, type: http, server: 127.0.0.1, port: 18083}
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: JP-Prov, type: http, server: 127.0.0.1, port: 18081}
proxy-groups:
  - {name: G1, type: select, proxies: [SubJP]}
  - {name: G2, type: select, use: [UserProv], filter: "^JP-", empty-fallback: REJECT}
rules: [MATCH,G2]
`;
 const r8AfterAdd=api.call('addNode',r8AddBase,{link:'http://127.0.0.1:19000#M2'});
 const r8G2AfterAdd=api.call('summary',r8AfterAdd).groups.find(g=>g.name==='G2');
 assert.deepEqual(r8G2AfterAdd.use,['UserProv']);
 assert.equal(r8G2AfterAdd.filter,'^JP-');
 assert.equal(r8G2AfterAdd['empty-fallback'],'REJECT');
 const r8EditedNode=api.call('saveNode',r8AfterAdd,{original:api.call('readNode',r8AfterAdd,{name:'M1'}),node:{...api.call('readNode',r8AfterAdd,{name:'M1'}),server:'127.0.0.2'}});
 const r8G2AfterEdit=api.call('summary',r8EditedNode).groups.find(g=>g.name==='G2');
 assert.deepEqual(r8G2AfterEdit.use,['UserProv']);
 assert.equal(r8G2AfterEdit.filter,'^JP-');
 // Editing G1's filter must NOT recalculate G2 or wipe G2's provider/filter/empty-fallback.
 const r8AfterG1=api.call('group',r8EditedNode,{oldName:'G1',group:{name:'G1',type:'select',proxies:['SubJP']},filter:'^M',ipFilter:''});
 const r8G2AfterG1=api.call('summary',r8AfterG1).groups.find(g=>g.name==='G2');
 assert.deepEqual(r8G2AfterG1.use,['UserProv']);
 assert.equal(r8G2AfterG1.filter,'^JP-');
 assert.equal(r8G2AfterG1['empty-fallback'],'REJECT');
 assert.equal(r8G2AfterG1.proxies,undefined,'saving G1 must not add proxies to G2');

 // Issue 6: deleteNode blocks manual node referenced by dialer-proxy or chain metadata, retaining original config.
 const r8ChainBase=`# Mclash manual-nodes: ["Hop1","Hop2"]
proxies:
  - {name: Hop1, type: http, server: 127.0.0.1, port: 18080}
  - {name: Hop2, type: http, server: 127.0.0.1, port: 18081, dialer-proxy: Hop1}
proxy-groups:
  - {name: ChainOut, type: select, proxies: [Hop2]}
rules: [MATCH,ChainOut]
`;
 assert.throws(()=>api.call('deleteNode',r8ChainBase,{name:'Hop1'}),/Hop2/);
 const r8ChainSet=api.call('chain',r8ChainBase,{id:'1',prepend:true,selected:['Hop1'],targets:['Hop2']});
 assert.throws(()=>api.call('deleteNode',r8ChainSet,{name:'Hop1'}),/Hop2|Chain 1/);

 // Issue 7: saving a group with proxies: [] succeeds when it has dynamic members, and rejects mismatched member edits.
 const r8EmptySaveBase=`proxies: []
proxy-providers:
  UserProv:
    type: inline
    payload:
      - {name: ProvA, type: http, server: 127.0.0.1, port: 18081}
proxy-groups:
  - {name: DynEmpty, type: select, proxies: [], use: [UserProv]}
rules: [MATCH,DynEmpty]
`;
 const r8EmptySaved=api.call('group',r8EmptySaveBase,{oldName:'DynEmpty',group:{name:'DynEmpty',type:'select',proxies:[],use:['UserProv']},includeDirect:false,includeReject:false});
 assert.deepEqual(api.call('summary',r8EmptySaved).groups[0].proxies,[],'proxies: [] stays empty without DIRECT');
 assert.deepEqual(api.call('summary',r8EmptySaved).groups[0].use,['UserProv']);
 assert.throws(()=>api.call('group',r8EmptySaveBase,{oldName:'DynEmpty',group:{name:'DynEmpty',type:'select',proxies:['DIRECT'],use:['UserProv']}}),/node matching regex/);

 // Issue 8: subscription ownership metadata prevents prefix misattribution for 2-Natural vs prefix 2-.
 const r8Sub1=`proxies:
  - {name: 2-Natural, type: http, server: 127.0.0.1, port: 18081}
  - {name: 2-Child, type: http, server: 127.0.0.1, port: 18082, dialer-proxy: 2-Natural}
`;
 const r8Sub2=`proxies:
  - {name: Other, type: http, server: 127.0.0.1, port: 18083}
  - {name: OtherChild, type: http, server: 127.0.0.1, port: 18084, dialer-proxy: Other}
`;
 const r8Merged=api.call('subscription','',{template:base,sources:[r8Sub1,r8Sub2],prefixes:['','2-']});
 assert.match(r8Merged,/# Mclash OpenWrt subscription-owners:/);
 const r8Extracted=api.call('subscriptionSources',r8Merged,{count:2,prefixes:['','2-']});
 assert.match(r8Extracted[0],/name: 2-Natural/);
 assert.match(r8Extracted[0],/dialer-proxy: 2-Natural/);
 assert.match(r8Extracted[1],/name: Other\b/);
 assert.match(r8Extracted[1],/dialer-proxy: Other\b/);
 // Reorder keeps identities and dialer-proxy intact.
 const r8Reordered=api.call('subscription',r8Merged,{template:base,sources:[r8Extracted[1],r8Extracted[0]],prefixes:['2-',''],refresh:true});
 const r8AfterReorder=api.call('subscriptionSources',r8Reordered,{count:2,prefixes:['2-','']});
 assert.match(r8AfterReorder[1],/name: 2-Natural/);
 assert.match(r8AfterReorder[0],/dialer-proxy: Other\b/);
 // Delete sub 2 keeps 2-Natural intact.
 const r8DeletedSub2=api.call('subscription',r8Merged,{template:base,sources:[r8Extracted[0]],prefixes:[''],refresh:true,allowEmpty:true});
 assert.ok(api.call('summary',r8DeletedSub2).nodes.includes('2-Natural'));
 assert.ok(!api.call('summary',r8DeletedSub2).nodes.includes('2-Other'));
 // Legacy config WITHOUT subscription-owners and ambiguous 2-Natural vs 2- must fail clearly.
 const r8LegacyAmbiguous=r8Merged.split('\n').filter(l=>!l.startsWith('# Mclash OpenWrt subscription-owners:')).join('\n');
 assert.throws(()=>api.call('subscriptionSources',r8LegacyAmbiguous,{count:2,prefixes:['','2-']}),/Unable to reliably identify subscription node ownership; re-download all subscriptions/);

 // Issue 9: subscriptionProxy honors bind-address (e.g. 127.0.0.2, ::1, and wildcards).
 assert.equal(api.call('subscriptionProxy','mixed-port: 7890\nbind-address: 127.0.0.2\nauthentication: ["u:p"]\n').proxy,'socks5h://127.0.0.2:7890');
 assert.equal(api.call('subscriptionProxy','port: 7891\nbind-address: "::1"\n').proxy,'http://[::1]:7891');
 assert.equal(api.call('subscriptionProxy','mixed-port: 7890\nbind-address: "0.0.0.0"\n').proxy,'socks5h://127.0.0.1:7890');
 // resetRules rejects custom providers occupying a built-in provider file path while keeping distinct custom providers.
 const defaultTpl=new (new Function('baseclass',fs.readFileSync(__dirname+'/../htdocs/luci-static/resources/mclash/template.js','utf8'))({extend:m=>function(){Object.assign(this,m);}}))().text;
 const renamedBuiltin=api.call('provider',defaultTpl,{name:'my-ai',oldName:'geosite-ai',provider:Object.assign({},api.call('summary',defaultTpl).allProviders['geosite-ai'])});
 assert.throws(()=>api.call('resetRules',renamedBuiltin,{template:defaultTpl}),/Rule provider path is already in use/);
 const distinctCustom=api.call('provider',defaultTpl,{name:'my-custom',oldName:null,provider:{type:'http',behavior:'domain',format:'mrs',url:'https://example.org/custom.mrs',path:'/etc/mclash/ruleset/my-custom.mrs',proxy:'DIRECT',interval:86400}});
 const afterDistinctReset=api.call('resetRules',distinctCustom,{template:defaultTpl});
 assert.equal(api.call('summary',afterDistinctReset).allProviders['my-custom'].path,'/etc/mclash/ruleset/my-custom.mrs');
 console.log('Round 8 checks passed: dynamic group fields, native filter/empty-fallback, dialer-proxy delete guard, proxies: [] save, subscription owners, and bind-address proxy endpoint');
}
