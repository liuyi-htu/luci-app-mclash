'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalog = new Map();
let id, context;
for (const line of fs.readFileSync(path.join(root, 'po/zh_Hans/mclash.po'), 'utf8').split('\n')) {
 if (line.startsWith('msgctxt ')) context = JSON.parse(line.slice(8));
 if (line.startsWith('msgid ')) id = JSON.parse(line.slice(6));
 if (line.startsWith('msgstr ') && id) {
  assert.equal(context, 'mclash', 'translations use a private context');
  assert.ok(!catalog.has(id), 'duplicate translation: ' + id);
  catalog.set(id, JSON.parse(line.slice(7)));
 }
}
const normalize = text => String(text).trim().replace(/[ \t\n]+/g, ' ');
const translate = (text, chinese) => chinese ? catalog.get(normalize(text)) || text : text;
assert.equal(translate('DNS management', false), 'DNS management');
assert.equal(translate('DNS management', true), 'DNS \u7ba1\u7406');
assert.equal(translate('Save', true), '\u4fdd\u5b58');
assert.equal(translate('Proxy LAN devices', true), '\u4ee3\u7406\u5c40\u57df\u7f51\u8bbe\u5907');
assert.equal(translate('● Running', true), '● \u8fd0\u884c\u4e2d');
for (const file of ['view/mclash/overview.js', 'mclash/management.js', 'mclash/proxy.js', 'mclash/update.js', 'mclash/notify.js']) {
 const source = fs.readFileSync(path.join(root, 'htdocs/luci-static/resources', file), 'utf8');
 assert.doesNotMatch(source, /[\u4e00-\u9fff]/, file + ' uses English source strings');
 for (const match of source.matchAll(/_\('([^'\n]*)'(?:, 'mclash')?\)/g)) {
  const text = match[1];
  assert.ok(match[0].includes(", 'mclash'"), file + ': missing translation context: ' + text);
  if (/^[A-Za-z●]/.test(text)) assert.ok(catalog.has(normalize(text)), file + ': missing Chinese translation: ' + text);
 }
}
assert.equal(translate('Configure ', true), '\u8bbe\u7f6e ');
assert.equal(translate(' · Configured', true), ' · \u5df2\u914d\u7f6e');
assert.equal(translate('Remaining traffic: ', true), '\u5269\u4f59\u6d41\u91cf：');
const I18n = new Function('baseclass', '_', fs.readFileSync(path.join(root,'htdocs/luci-static/resources/mclash/i18n.js'),'utf8'))({extend: members => function(){Object.assign(this,members);}}, (text,context)=>context==='mclash'?translate(text,true):text);
const messages=new I18n();
assert.equal(messages.translate('Mihomo 1.19.32 installed; service remains stopped'),'Mihomo 1.19.32 \u5df2\u5b89\u88c5，\u670d\u52a1\u4fdd\u6301\u505c\u6b62');
assert.ok(messages.translate('SHA256 mismatch; existing core unchanged; Existing core unchanged; uploaded file retained for retry').includes('\u4e0a\u4f20\u6587\u4ef6\u5df2\u4fdd\u7559'));
assert.equal(messages.translate('Unsupported VMess transport type: xhttp'),'\u6682\u4e0d\u652f\u6301 VMess \u4f20\u8f93\u7c7b\u578b：xhttp');
console.log('English fallback and Simplified Chinese translation coverage passed');

// Verify the compiled catalog with the real LuCI lookup algorithm, including whitespace.
if (process.argv[2] && process.argv[3]) {
 const binary=fs.readFileSync(process.argv[2]), index=binary.readUInt32BE(binary.length-4), TR={};
 for(let offset=index;offset<binary.length-4;offset+=16) {
  const hash=binary.readUInt32BE(offset).toString(16).padStart(8,'0'), start=binary.readUInt32BE(offset+8), length=binary.readUInt32BE(offset+12);
  TR[hash]=binary.subarray(start,start+length).toString('utf8');
 }
 const cbi=fs.readFileSync(process.argv[3],'utf8');
 const lookup=new Function('window','TR',cbi.slice(cbi.indexOf('function s8('),cbi.indexOf('function N_('))+';return _;')({TR},TR);
 for(const [id,zh] of catalog) {
  if(/\\[nt]/.test(id))continue;
  assert.equal(lookup(id,'mclash'),zh,'compiled catalog misses '+id);
 }
 assert.equal(lookup('Configure ','mclash'),'\u8bbe\u7f6e ');
 assert.equal(lookup(' · Configured','mclash'),' · \u5df2\u914d\u7f6e');
 assert.equal(lookup('Remaining traffic: ','mclash'),'\u5269\u4f59\u6d41\u91cf：');
 console.log('Compiled LMO lookup passed with the real LuCI hashing and whitespace rules');
}

assert.equal(messages.localizeGroups('rules: [MATCH,🌍 Foreign]'),'rules: [MATCH,🌍 \u56fd\u5916]');
assert.equal(messages.localizeGroups({groups:[{name:'🚀 Domestic'}]}).groups[0].name,'🚀 \u56fd\u5185');
const scopeLine='2026-10-13 10:00:00 Proxy scope: router traffic=Enabled, LAN devices=All devices, IPv6=Disabled; interfaces: br-lan';
const scopeChinese=messages.logText(scopeLine);
assert.ok(scopeChinese.startsWith('2026-10-13 10:00:00 \u4ee3\u7406\u8303\u56f4：\u4ee3\u7406\u672c\u673a='));
assert.doesNotMatch(scopeChinese, /LAN devices|\u4ee3\u7406\u5c40\u57df\u7f51\u8bbe\u5907/);
assert.equal(messages.logText(scopeLine.replace(', LAN devices=All devices', '')), scopeChinese);
assert.doesNotMatch(messages.logText(scopeLine.replace('All devices','Disabled')), /LAN devices|\u4ee3\u7406\u5c40\u57df\u7f51\u8bbe\u5907/);
assert.equal(messages.logText('2026-10-13 10:00:01 Startup complete, capture mode: tun'),'2026-10-13 10:00:01 \u542f\u52a8\u5b8c\u6210，\u63a5\u7ba1\u65b9\u5f0f：tun');
assert.equal(messages.logText('2026-10-13 10:00:00 Boot delay enabled: waiting 60s before starting'),'2026-10-13 10:00:00 \u5f00\u673a\u5ef6\u8fdf\u542f\u52a8：\u7b49\u5f85 60 \u79d2\u540e\u542f\u52a8');
assert.equal(messages.translate('Node is still referenced by source rules: 192.168.1.50'),'\u8282\u70b9\u4ecd\u88ab\u6765\u6e90\u89c4\u5219\u5f15\u7528：192.168.1.50');
assert.equal(messages.translate('Node is still referenced by global via node: 192.168.1.40'),'\u8282\u70b9\u4ecd\u88ab\u5168\u5c40\u7ecf\u8282\u70b9\u5f15\u7528：192.168.1.40');
assert.equal(messages.translate('Node is still referenced by global via node: 192.168.1.40; source rules: 192.168.1.50'),'\u8282\u70b9\u4ecd\u88ab\u5168\u5c40\u7ecf\u8282\u70b9\u5f15\u7528：192.168.1.40；\u6765\u6e90\u89c4\u5219\u5f15\u7528：192.168.1.50');
assert.equal(messages.translate('Rule provider is still referenced by source rules: 192.168.1.60'),'\u89c4\u5219\u63d0\u4f9b\u8005\u4ecd\u88ab\u6765\u6e90\u89c4\u5219\u5f15\u7528：192.168.1.60');
assert.equal(messages.translate('Rule provider is still referenced by DNS; remove the DNS reference first'),'\u89c4\u5219\u63d0\u4f9b\u8005\u4ecd\u88ab DNS \u5f15\u7528，\u8bf7\u5148\u79fb\u9664 DNS \u5f15\u7528');
assert.equal(messages.translate('Node is still referenced by rules: DOMAIN,ok.example,RuleNode'),'\u8282\u70b9\u4ecd\u88ab\u89c4\u5219\u5f15\u7528：DOMAIN,ok.example,RuleNode');
assert.equal(messages.translate('Node is still referenced by sub-rules: custom-s: DOMAIN,s.example,SubNode'),'\u8282\u70b9\u4ecd\u88ab\u5b50\u89c4\u5219\u5f15\u7528：custom-s: DOMAIN,s.example,SubNode');
assert.equal(messages.translate('Node OldSub was removed from the subscription but is still referenced by disabled rule DOMAIN,removed.example,OldSub; update the rules first; original configuration retained'),'\u8282\u70b9 OldSub \u5df2\u4ece\u8ba2\u9605\u4e2d\u79fb\u9664，\u4f46\u4ecd\u88ab\u505c\u7528\u89c4\u5219 DOMAIN,removed.example,OldSub \u5f15\u7528；\u8bf7\u5148\u66f4\u65b0\u89c4\u5219，\u5df2\u4fdd\u7559\u539f\u914d\u7f6e');
assert.equal(messages.translate('Missing rule provider: geosite-custom'),'\u7f3a\u5c11\u89c4\u5219\u96c6\uff1ageosite-custom');
assert.equal(messages.translate('Proxy provider prov-a was not found'),'\u672a\u627e\u5230\u8282\u70b9\u8ba2\u9605\u6e90 prov-a');
assert.equal(messages.translate('Group Custom is used by: Rules'),'\u4ee3\u7406\u7ec4 Custom \u4ecd\u88ab\u4f7f\u7528\uff1aRules');
assert.equal(messages.translate('Enter uuid'),'\u8bf7\u586b\u5199 uuid');
assert.equal(messages.logText('2026-10-13 10:00:02 Failed: LAN interface does not exist: br-guest'),'2026-10-13 10:00:02 \u5931\u8d25\uff1a\u5c40\u57df\u7f51\u8bbe\u5907\u4e0d\u5b58\u5728\uff1abr-guest');
assert.equal(messages.logText('2026-10-13 10:00:02 TProxy 7894 is already in use'),'2026-10-13 10:00:02 TProxy 7894 \u7aef\u53e3\u5df2\u88ab\u5360\u7528');
assert.equal(messages.logText('2026-10-13 10:00:02 DNS 1053 is already in use'),'2026-10-13 10:00:02 DNS 1053 \u7aef\u53e3\u5df2\u88ab\u5360\u7528');
assert.equal(messages.logText('------------------------------------------------------------'),'------------------------------------------------------------');

const Override=new Function('baseclass','i18n',fs.readFileSync(path.join(root,'htdocs/luci-static/resources/mclash/overrides.js'),'utf8'))({extend:members=>function(){Object.assign(this,members);}},messages);
const localizedAPI=new Override();
const groupConfig='proxies: [{name: Custom, type: http, server: example.org, port: 80}]\nproxy-groups: [{name: "🚀 Domestic", type: select, proxies: [DIRECT]}, {name: "🌍 Foreign", type: select, proxies: [DIRECT]}]\nrules: ["MATCH,🌍 Foreign"]\n';
assert.equal(localizedAPI.call('summary',groupConfig).groups[0].name,'🚀 \u56fd\u5185');
const edited=localizedAPI.call('group',messages.localizeGroups(groupConfig),{oldName:'🚀 \u56fd\u5185',group:{name:'🚀 \u56fd\u5185',type:'select',proxies:['DIRECT']},filter:'',includeDirect:true});
assert.ok(edited.includes('🌍 \u56fd\u5916'));
assert.equal(localizedAPI.call('summary',edited).groups[0].name,'🚀 \u56fd\u5185');

// Exact built-in localization must preserve custom names containing built-in substrings.
const customSubCfg='# Mclash OpenWrt subscription-names: ["VIP 🌍 Foreign"]\nproxies: [{name: "🚀 Domestic Node", type: http, server: 1.1.1.1, port: 80, dialer-proxy: "🚀 Domestic"}]\nproxy-groups: [{name: "🚀 Domestic", type: select, proxies: ["🚀 Domestic Node"]}, {name: "Custom 🌍 Foreign", type: select, proxies: ["🌍 Foreign"]}]\nrules: ["DOMAIN,a.example,🌍 Foreign", "SUB-RULE,(DOMAIN,b),🚀 Domestic", "MATCH,🚀 Domestic"]\n';
const customLocalized=messages.localizeGroups(customSubCfg);
assert.ok(customLocalized.includes('subscription-names: ["VIP 🌍 Foreign"]'));
assert.ok(customLocalized.includes('name: "🚀 Domestic Node"'));
assert.ok(customLocalized.includes('dialer-proxy: "🚀 \u56fd\u5185"'));
assert.ok(customLocalized.includes('name: "🚀 \u56fd\u5185"'));
assert.ok(customLocalized.includes('name: "Custom 🌍 Foreign"'));
assert.ok(customLocalized.includes('proxies: ["🌍 \u56fd\u5916"]'));
assert.ok(customLocalized.includes('DOMAIN,a.example,🌍 \u56fd\u5916'));
assert.ok(customLocalized.includes('SUB-RULE,(DOMAIN,b),🚀 Domestic'));
assert.ok(customLocalized.includes('MATCH,🚀 \u56fd\u5185'));
const customSummary=localizedAPI.call('summary',customSubCfg);
assert.deepEqual(customSummary.nodes,['🚀 Domestic Node']);
assert.equal(customSummary.groups[0].name,'🚀 \u56fd\u5185');
assert.equal(customSummary.groups[1].name,'Custom 🌍 Foreign');
assert.equal(customSummary.groups[1].proxies[0],'🌍 \u56fd\u5916');
assert.equal(customSummary.rules[1],'SUB-RULE,(DOMAIN,b),🚀 Domestic');
assert.equal(customSummary.rules[2],'MATCH,🚀 \u56fd\u5185');
const mixedLayout='proxy-groups:\n- name: "🌍 Foreign" # policy\n  type: select\n  proxies: [DIRECT]\n- proxies: [🌍 Foreign]\n  name: Extra\n  type: select\ndns:\n  nameserver: [ https://1.1.1.1/dns-query#🌍 Foreign ]\n  fallback:\n    - https://8.8.8.8/dns-query#🌍 Foreign # note\n    - "https://9.9.9.9/dns-query#%F0%9F%8C%8D%20Foreign&ecs=1.1.1.0/24"\nrules:\n- MATCH,🌍 Foreign # fallback\nsub-rules:\n  Route: [\n    "MATCH,🌍 Foreign"\n  ]\n';
assert.equal(messages.localizeGroups(mixedLayout),mixedLayout.replaceAll('🌍 Foreign','🌍 \u56fd\u5916').replace('%F0%9F%8C%8D%20Foreign','%F0%9F%8C%8D%20%E5%9B%BD%E5%A4%96'));
// Also verify Dart normalizes exact built-in Chinese group names without mangling custom names.
const zhCustomCfg='# Mclash OpenWrt subscription-names: ["VIP 🌍 \u56fd\u5916"]\nproxies: [{name: "My 🚀 \u56fd\u5185 Node", type: http, server: 1.1.1.1, port: 80, dialer-proxy: "🚀 \u56fd\u5185"}]\nproxy-groups: [{name: "🚀 \u56fd\u5185", type: select, proxies: ["My 🚀 \u56fd\u5185 Node"]}, {name: "Custom 🌍 \u56fd\u5916", type: select, proxies: ["🌍 \u56fd\u5916"]}]\nrules: ["MATCH,🌍 \u56fd\u5916"]\n';
const enMessages=new I18n();
const RawOverride=new Function('baseclass','i18n',fs.readFileSync(path.join(root,'htdocs/luci-static/resources/mclash/overrides.js'),'utf8'))({extend:members=>function(){Object.assign(this,members);}},{translate:t=>t,localizeGroups:v=>v,logText:t=>t});
const rawSummary=new RawOverride().call('summary',zhCustomCfg);
assert.deepEqual(rawSummary.nodes,['My 🚀 \u56fd\u5185 Node']);
assert.equal(rawSummary.groups[0].name,'🚀 Domestic');
assert.equal(rawSummary.groups[1].name,'Custom 🌍 \u56fd\u5916');
assert.equal(rawSummary.groups[1].proxies[0],'🌍 Foreign');
assert.equal(rawSummary.rules[0],'MATCH,🌍 Foreign');
// Chinese UI round-trip for DNS management, manual node dialer-proxy, shareNode, and cycle detection.
const zhDnsBase=messages.localizeGroups('proxies: [{name: Seed, type: socks5, server: 1.1.1.1, port: 1080}]\nproxy-groups: [{name: "🚀 Domestic", type: select, proxies: [Seed]}, {name: "🌍 Foreign", type: select, proxies: [DIRECT]}]\ndns:\n  enable: true\n  nameserver:\n    - "https://1.1.1.1/dns-query#🌍 Foreign"\nrules: ["MATCH,🌍 Foreign"]\n');
assert.ok(localizedAPI.call('summary',zhDnsBase).dnsYaml.includes('#🌍 \u56fd\u5916'));
const zhDnsEdited=localizedAPI.call('dns',zhDnsBase,{yaml:'nameserver:\n  - "https://8.8.8.8/dns-query#🚀 \u56fd\u5185"\n'});
assert.ok(zhDnsEdited.includes('#🚀 \u56fd\u5185'));
assert.ok(new RawOverride().call('summary',zhDnsEdited).dnsYaml.includes('#🚀 Domestic'));
assert.throws(()=>localizedAPI.call('saveNode',messages.localizeGroups(groupConfig),{node:{name:'Loop',type:'socks5',server:'1.2.3.4',port:1080,'dialer-proxy':'🚀 \u56fd\u5185'},original:null}),/\u73af|\u94fe\u8def|cycle/i);
assert.throws(()=>localizedAPI.call('addNode',messages.localizeGroups(groupConfig),{link:'proxies:\n  - {name: Loop2, type: socks5, server: 1.2.3.4, port: 1080, dialer-proxy: "🚀 \u56fd\u5185"}\n'}),/\u73af|\u94fe\u8def|cycle/i);
const zhFiltered=localizedAPI.call('group',zhDnsBase,{oldName:'🚀 \u56fd\u5185',group:{name:'🚀 \u56fd\u5185',type:'select',url:'http://connect.rom.miui.com/generate_204'},filter:'^Seed$',includeDirect:true,includeReject:false});
const zhWithHop=localizedAPI.call('saveNode',zhFiltered,{node:{name:'Hop',type:'socks5',server:'1.2.3.4',port:1080,'dialer-proxy':'🚀 \u56fd\u5185'},original:null});
const zhReadHop=localizedAPI.call('readNode',zhWithHop,{name:'Hop'});
assert.equal(zhReadHop['dialer-proxy'],'🚀 \u56fd\u5185');
assert.ok(localizedAPI.call('shareNode',zhWithHop,{name:'Hop'}).yaml.includes('🚀 \u56fd\u5185'));
const zhSavedHop=localizedAPI.call('saveNode',zhWithHop,{node:Object.assign({},zhReadHop,{port:1081}),original:zhReadHop});
assert.equal(localizedAPI.call('readNode',zhSavedHop,{name:'Hop'}).port,1081);
console.log('Exact built-in group localization checks passed');
