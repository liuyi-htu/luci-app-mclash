'use strict';
'require baseclass';

function translate(message) {
 var text = String(message).replace(/^(Proxy scope: router traffic=.+), LAN devices=[^,]+, IPv6=/, '$1, IPv6='), direct = _(text, 'mclash');
 if (direct !== text) return direct;
 var patterns = [
  [/^Startup complete, capture mode: (.+)$/, 'Startup complete, capture mode: %s'],
  [/^Boot delay enabled: waiting ([0-9]+)s before starting$/, 'Boot delay enabled: waiting %ss before starting'],
  [/^Node is still referenced by global via node: (.+); source rules: (.+)$/, 'Node is still referenced by global via node: %s; source rules: %s'],
  [/^Node is still referenced by global via node: (.+)$/, 'Node is still referenced by global via node: %s'],
  [/^Node is still referenced by source rules: (.+)$/, 'Node is still referenced by source rules: %s'],
  [/^Node is still referenced by rules: (.+)$/, 'Node is still referenced by rules: %s'],
  [/^Node is still referenced by sub-rules: (.+)$/, 'Node is still referenced by sub-rules: %s'],
  [/^Node is still referenced by node dialer-proxy: (.+)$/, 'Node is still referenced by node dialer-proxy: %s'],
  [/^Node is still referenced by: (.+)$/, 'Node is still referenced by: %s'],
  [/^Duplicate subscription node name: (.+)$/, 'Duplicate subscription node name: %s'],
  [/^Rule provider is still referenced by source rules: (.+)$/, 'Rule provider is still referenced by source rules: %s'],
  [/^Missing rule provider: (.+)$/, 'Missing rule provider: %s'],
  [/^Proxy provider (.+) was not found$/, 'Proxy provider %s was not found'],
  [/^Group (.+) is used by: (.+)$/, 'Group %s is used by: %s'],
  [/^Enter ([a-z][a-z0-9-]*)$/, 'Enter %s'],
  [/^LAN interface does not exist: (.+)$/, 'LAN interface does not exist: %s'],
  [/^TProxy ([0-9]+) is already in use$/, 'TProxy %s is already in use'],
  [/^Core exited unexpectedly, exit code=(.+)$/, 'Core exited unexpectedly, exit code=%s'],
  [/^Failed: (.+)$/, 'Failed: %s', true],
  [/^Proxy scope: router traffic=(.+), IPv6=(.+); interfaces: (.+)$/, 'Proxy scope: router traffic=%s, IPv6=%s; interfaces: %s', true],
  [/^Access control: IPv4=(.*); IPv6=(.*)$/, 'Access control: IPv4=%s; IPv6=%s', true],
  [/^Mihomo (.+) installed; service remains stopped$/, 'Mihomo %s installed; service remains stopped'],
  [/^Mihomo (.+) installed; service is running again$/, 'Mihomo %s installed; service is running again'],
  [/^(.+)[,;] Existing core unchanged; uploaded file retained for retry$/, '%s; Existing core unchanged; uploaded file retained for retry', true],
  [/^(.+); Previous core restored; service is running again$/, '%s; Previous core restored; service is running again', true],
  [/^(.+); Previous core restored, but service restart failed; check the log$/, '%s; Previous core restored, but service restart failed; check the log', true],
  [/^(.+); Failed to restore the previous core; check the log; backup retained$/, '%s; Failed to restore the previous core; check the log; backup retained', true],
  [/^Unsupported VMess transport type: (.+)$/, 'Unsupported VMess transport type: %s'],
  [/^Unsupported VMess TLS type: (.+)$/, 'Unsupported VMess TLS type: %s'],
  [/^Unsupported TCP camouflage type: (.+)$/, 'Unsupported TCP camouflage type: %s'],
  [/^VMess (.+) must be an integer$/, 'VMess %s must be an integer'],
  [/^Proxy group (.+) was not found in the configuration$/, 'Proxy group %s was not found in the configuration'],
  [/^Invalid upstream for proxy group (.+)$/, 'Invalid upstream for proxy group %s'],
  [/^Proxy group (.+) has no chainable members$/, 'Proxy group %s has no chainable members'],
  [/^No nodes match (.+); adjust the regex or select DIRECT$/, 'No nodes match %s; adjust the regex or select DIRECT'],
  [/^No nodes match (.+); adjust the regex or add a built-in policy$/, 'No nodes match %s; adjust the regex or add a built-in policy'],
  [/^No nodes match (.+); adjust the IP filter or regex, or add a built-in policy$/, 'No nodes match %s; adjust the IP filter or regex, or add a built-in policy'],
  [/^Node is missing (.+)$/, 'Node is missing %s', true],
  [/^Conflicting node parameter aliases: (.+)$/, 'Conflicting node parameter aliases: %s'],
  [/^Node parameter (.+) must be true\/false or 1\/0$/, 'Node parameter %s must be true/false or 1/0'],
  [/^Subscription (.+) has no embedded proxies$/, 'Subscription %s has no embedded proxies'],
  [/^Subscription (.+) has duplicate node names$/, 'Subscription %s has duplicate node names'],
  [/^Subscription (.+) has a node without a name or type$/, 'Subscription %s has a node without a name or type'],
  [/^Node (.+) was removed from the subscription but is still referenced by rules; update the rules first; original configuration retained$/, 'Node %s was removed from the subscription but is still referenced by rules; update the rules first; original configuration retained'],
  [/^Node (.+) was removed from the subscription but is still referenced by disabled rule (.+); update the rules first; original configuration retained$/, 'Node %s was removed from the subscription but is still referenced by disabled rule %s; update the rules first; original configuration retained'],
  [/^Node (.+) connects to different entries in multiple chains; adjust the selection$/, 'Node %s connects to different entries in multiple chains; adjust the selection']
 ];
 for (var i = 0; i < patterns.length; i++) {
  var match = patterns[i][0].exec(text);
  if (match) {
   var template = _(patterns[i][1], 'mclash');
   if (template === patterns[i][1]) return text;
   var argument = 0;
   return template.replace(/%s/g, function() { argument++; return patterns[i][2] ? translate(match[argument]) : match[argument]; });
  }
 }
 return text;
}
function localizeGroups(value) {
 var dom = '🚀 ' + _('Domestic', 'mclash'), frg = '🌍 ' + _('Foreign', 'mclash');
 if (dom === '🚀 Domestic' && frg === '🌍 Foreign') return value;
 function exact(name) {
  return name === '🚀 Domestic' ? dom : name === '🌍 Foreign' ? frg : name;
 }
 function ruleTarget(rule) {
  if (typeof rule !== 'string') return rule;
  var first = rule.indexOf(',');
  if (first < 0) return rule;
  var type = rule.slice(0, first).trim().toUpperCase();
  if (type === 'SUB-RULE') return rule;
  var logic = type === 'AND' || type === 'OR' || type === 'NOT';
  var spans = [], start = 0, depth = 0;
  for (var i = 0; i < rule.length; i++) {
   var ch = rule[i];
   if (logic && ch === '(') depth++;
   else if (logic && ch === ')' && depth > 0) depth--;
   else if (ch === ',' && (!logic || depth === 0)) { spans.push([start, i]); start = i + 1; }
  }
  spans.push([start, rule.length]);
  var idx = type === 'MATCH' ? 1 : 2;
  if (spans.length <= idx) return rule;
  var raw = rule.slice(spans[idx][0], spans[idx][1]);
  var lead = raw.length - raw.trimLeft().length, trail = raw.length - raw.trimRight().length;
  var mapped = exact(raw.trim());
  if (mapped === raw.trim()) return rule;
  return rule.slice(0, spans[idx][0] + lead) + mapped + rule.slice(spans[idx][1] - trail);
 }
 function mapToken(raw) {
  var lead = raw.length - raw.trimLeft().length, trail = raw.length - raw.trimRight().length;
  var inner = raw.slice(lead, raw.length - trail);
  var q = '';
  if (inner.length >= 2 && ((inner[0] === '"' && inner[inner.length - 1] === '"') || (inner[0] === "'" && inner[inner.length - 1] === "'"))) {
   q = inner[0]; inner = inner.slice(1, -1);
  }
  var mapped = exact(inner);
  if (mapped === inner) return raw;
  return raw.slice(0, lead) + q + mapped + q + (trail ? raw.slice(raw.length - trail) : '');
 }
 function yamlComment(text) {
  var quote = '', escaped = false;
  for (var i = 0; i < text.length; i++) {
   var ch = text[i];
   if (quote) {
    if (escaped) escaped = false;
    else if (quote === '"' && ch === '\\') escaped = true;
    else if (ch === quote) quote = '';
   } else if (ch === '"' || ch === "'") quote = ch;
   else if (ch === '#' && (i === 0 || /[ \t]/.test(text[i - 1]))) return i;
  }
  return text.length;
 }
 function mapYamlToken(raw) {
  var end = yamlComment(raw);
  return mapToken(raw.slice(0, end)) + raw.slice(end);
 }
 function mapRuleToken(raw) {
  var end = yamlComment(raw), note = raw.slice(end);
  raw = raw.slice(0, end);
  var lead = raw.length - raw.trimLeft().length, trail = raw.length - raw.trimRight().length;
  var inner = raw.slice(lead, raw.length - trail);
  var q = '';
  if (inner.length >= 2 && ((inner[0] === '"' && inner[inner.length - 1] === '"') || (inner[0] === "'" && inner[inner.length - 1] === "'"))) {
   q = inner[0]; inner = inner.slice(1, -1);
  }
  var mapped = ruleTarget(inner);
  if (mapped === inner) return raw + note;
  return raw.slice(0, lead) + q + mapped + q + (trail ? raw.slice(raw.length - trail) : '') + note;
 }
 function mapFlowList(inner) {
  var out = '', tok = '', q = '';
  for (var i = 0; i < inner.length; i++) {
   var ch = inner[i];
   if (q) { tok += ch; if (ch === q && inner[i - 1] !== '\\') q = ''; }
   else if (ch === '"' || ch === "'") { q = ch; tok += ch; }
   else if (ch === ',') { out += mapToken(tok) + ','; tok = ''; }
   else tok += ch;
  }
  return out + mapToken(tok);
 }
 function mapFlowRules(inner) {
  var out = '', tok = '', q = '', depth = 0, escaped = false;
  for (var i = 0; i < inner.length; i++) {
   var ch = inner[i];
   if (q) {
    tok += ch;
    if (escaped) escaped = false;
    else if (q === '"' && ch === '\\') escaped = true;
    else if (ch === q) q = '';
   }
   else if (ch === '"' || ch === "'") { q = ch; tok += ch; }
   else if (ch === '(') { depth++; tok += ch; }
   else if (ch === ')' && depth > 0) { depth--; tok += ch; }
   else if (ch === ',' && depth === 0) {
    if (tok.trim().toUpperCase() === 'MATCH' && !out) return mapRuleToken(inner);
    out += mapRuleToken(tok) + ','; tok = '';
   } else tok += ch;
  }
  return out ? out + mapRuleToken(tok) : mapRuleToken(tok);
 }
 function mapRuleLists(line, nextLine) {
  var out = '', start = 0, depth = 0, previous = '', quote = '', escaped = false;
  for (var i = 0; i < line.length; i++) {
   var ch = line[i];
   if (quote) {
    if (escaped) escaped = false;
    else if (quote === '"' && ch === '\\') escaped = true;
    else if (ch === quote) quote = '';
   } else if (ch === '"' || ch === "'") quote = ch;
   else if (ch === '[' && (depth > 0 || previous === ':')) {
    if (depth++ === 0) { out += line.slice(start, i + 1); start = i + 1; }
   } else if (ch === ']' && depth > 0 && --depth === 0) {
    out += mapFlowRules(line.slice(start, i)) + ']';
    start = i + 1;
   }
   if (!/\s/.test(ch)) previous = ch;
   if (i === line.length - 1 && depth > 0) {
    var continuation = nextLine();
    if (continuation !== undefined) line += '\n' + continuation;
   }
  }
  return out + line.slice(start);
 }
 function replaceField(line, fname) {
  var res = '', rest = line, pat = fname + ':', pos;
  while ((pos = rest.indexOf(pat)) >= 0) {
   res += rest.slice(0, pos + pat.length);
   if (pos > 0 && /[A-Za-z0-9_-]/.test(rest[pos - 1])) { rest = rest.slice(pos + pat.length); continue; }
   rest = rest.slice(pos + pat.length);
   var val = '', q = '', i = 0;
   for (; i < rest.length; i++) {
    var ch = rest[i];
    if (q) { val += ch; if (ch === q && rest[i - 1] !== '\\') q = ''; }
    else if (ch === '"' || ch === "'") { q = ch; val += ch; }
    else if (ch === ',' || ch === '}') break;
    else val += ch;
   }
   res += mapYamlToken(val);
   rest = rest.slice(i);
  }
  return res + rest;
 }
 function replaceList(line, fname) {
  var res = '', rest = line, pat = fname + ':', pos;
  while ((pos = rest.indexOf(pat)) >= 0) {
   res += rest.slice(0, pos + pat.length);
   if (pos > 0 && /[A-Za-z0-9_-]/.test(rest[pos - 1])) { rest = rest.slice(pos + pat.length); continue; }
   rest = rest.slice(pos + pat.length);
   var m = /^[ \t]*\[/.exec(rest);
   if (m) {
    res += m[0]; rest = rest.slice(m[0].length);
    var inner = '', q = '', i = 0;
    for (; i < rest.length; i++) {
     var ch = rest[i];
     if (q) { inner += ch; if (ch === q && rest[i - 1] !== '\\') q = ''; }
     else if (ch === '"' || ch === "'") { q = ch; inner += ch; }
     else if (ch === ']') break;
     else inner += ch;
    }
    res += mapFlowList(inner); rest = rest.slice(i);
   }
  }
  return res + rest;
 }
 function localizeMapKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  var out = {};
  Object.keys(obj).forEach(function(k) { out[exact(k)] = obj[k]; });
  return out;
 }
 function mapDnsLine(line) {
  var end = yamlComment(line), body = line.slice(0, end), note = line.slice(end);
  return body.replace(/#([^&"',\]}]+)/g, function(all, raw) {
   var trimmed = raw.replace(/[ \t\r]+$/, ''), trail = raw.slice(trimmed.length);
   var decoded = trimmed;
   try { decoded = decodeURIComponent(trimmed); } catch (_) {}
   var mapped = exact(decoded);
   if (mapped === decoded) return all;
   return '#' + (trimmed === decoded ? mapped : encodeURIComponent(mapped)) + trail;
  }) + note;
 }
 function localizeYaml(text) {
  var section = '', inProxies = false, consumed = -1;
  return text.split('\n').map(function(line, index, lines) {
   if (index <= consumed) return null;
   function nextLine() {
    if (index + 1 >= lines.length) return undefined;
    consumed = ++index;
    return lines[index];
   }
   var metaKey = /^# Mclash (?:group-(?:filters|ip-filters|direct|reject)): /.exec(line);
   if (metaKey) {
    try { return metaKey[0] + JSON.stringify(localizeMapKeys(JSON.parse(line.slice(metaKey[0].length)))); } catch (_) { return line; }
   }
   if (line.indexOf('# Mclash rule-state: ') === 0) {
    var pfx = '# Mclash rule-state: ';
    try {
     var st = JSON.parse(line.slice(pfx.length));
     if (Array.isArray(st.rules)) st.rules = st.rules.map(function(e) { return e && typeof e.text === 'string' ? Object.assign({}, e, {text: ruleTarget(e.text)}) : e; });
     if (st.providers && typeof st.providers === 'object') Object.keys(st.providers).forEach(function(k) {
      if (st.providers[k] && typeof st.providers[k].proxy === 'string') st.providers[k].proxy = exact(st.providers[k].proxy);
     });
     return pfx + JSON.stringify(st);
    } catch (_) { return line; }
   }
   if (line.indexOf('# Mclash OpenWrt capture: ') === 0) {
    var cpfx = '# Mclash OpenWrt capture: ';
    try {
     var net = JSON.parse(line.slice(cpfx.length));
     if (net && net.accessSubRules && typeof net.accessSubRules === 'object') {
      Object.keys(net.accessSubRules).forEach(function(src) {
       if (Array.isArray(net.accessSubRules[src])) net.accessSubRules[src] = net.accessSubRules[src].map(ruleTarget);
      });
     }
     return cpfx + JSON.stringify(net);
    } catch (_) { return line; }
   }
   if (line[0] === '#') return line;
   var top = /^([A-Za-z0-9_-]+):/.exec(line);
   if (top) {
    section = top[1]; inProxies = false;
    if (section === 'rules' || section === 'sub-rules') return mapRuleLists(line, nextLine);
    if (section === 'dns') return mapDnsLine(line);
    if (section === 'proxy-groups') return replaceList(['name','dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'].reduce(replaceField, line), 'proxies');
    if (section === 'proxies') return replaceField(line, 'dialer-proxy');
    if (section === 'listeners') return replaceField(line, 'proxy');
    if (section === 'rule-providers' || section === 'proxy-providers') return replaceField(replaceField(line, 'proxy'), 'dialer-proxy');
    return line;
   }
   if (section === 'proxy-groups') {
    if (/^[ \t]*(-[ \t]+)?\{/.test(line)) return replaceList(['name','dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'].reduce(replaceField, line), 'proxies');
    if (/^[ \t]*(-[ \t]+)?proxies:[ \t]*\[/.test(line)) { inProxies = false; return replaceList(line, 'proxies'); }
    if (/^[ \t]*(-[ \t]+)?proxies:[ \t]*(?:#.*)?$/.test(line)) { inProxies = true; return line; }
    if (/^[ \t]*(-[ \t]+)?(name|dialer-proxy|mclash-chain-upstream|empty-fallback|default-selected):/.test(line)) { inProxies = false; return ['name','dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'].reduce(replaceField, line); }
    if (/^[ \t]*-[ \t]+[A-Za-z0-9_-]+:/.test(line)) { inProxies = false; return line; }
    if (inProxies && /^[ \t]+-[ \t]+/.test(line)) { var d = line.indexOf('-'); return line.slice(0, d + 1) + mapYamlToken(line.slice(d + 1)); }
    if (/^[ \t]+[A-Za-z0-9_-]+:/.test(line)) inProxies = false;
    return line;
   }
   if (section === 'proxies') return replaceField(line, 'dialer-proxy');
   if (section === 'listeners') return replaceField(line, 'proxy');
   if (section === 'rule-providers' || section === 'proxy-providers') return replaceField(replaceField(line, 'proxy'), 'dialer-proxy');
   if (section === 'rules' || section === 'sub-rules') {
    if (/^[ \t]*-[ \t]+/.test(line)) {
     var rm = line.indexOf('-'); return line.slice(0, rm + 1) + mapRuleToken(line.slice(rm + 1));
    }
    return mapRuleLists(line, nextLine);
   }
   if (section === 'dns') return mapDnsLine(line);
   return line;
  }).filter(function(line) { return line !== null; }).join('\n');
 }
 function localizeSummary(summary) {
  var out = Object.assign({}, summary);
  if (typeof out.dnsYaml === 'string') out.dnsYaml = out.dnsYaml.split('\n').map(mapDnsLine).join('\n');
  if (Array.isArray(out.groups)) out.groups = out.groups.map(function(g) {
   if (!g || typeof g !== 'object') return g;
   var next = Object.assign({}, g);
   if (typeof next.name === 'string') next.name = exact(next.name);
   if (Array.isArray(next.proxies)) next.proxies = next.proxies.map(exact);
   ['dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'].forEach(function(k) {
    if (typeof next[k] === 'string') next[k] = exact(next[k]);
   });
   return next;
  });
  if (Array.isArray(out.policies)) out.policies = out.policies.map(exact);
  ['filters','ipFilters','direct','reject'].forEach(function(k) {
   if (out[k] && typeof out[k] === 'object') out[k] = localizeMapKeys(out[k]);
  });
  if (Array.isArray(out.rules)) out.rules = out.rules.map(ruleTarget);
  if (out.ruleState && typeof out.ruleState === 'object') {
   var st = Object.assign({}, out.ruleState);
   if (Array.isArray(st.rules)) st.rules = st.rules.map(function(e) { return e && typeof e.text === 'string' ? Object.assign({}, e, {text: ruleTarget(e.text)}) : e; });
   if (st.providers && typeof st.providers === 'object') {
    var ps = {};
    Object.keys(st.providers).forEach(function(k) {
     var item = st.providers[k];
     ps[k] = item && typeof item.proxy === 'string' ? Object.assign({}, item, {proxy: exact(item.proxy)}) : item;
    });
    st.providers = ps;
   }
   out.ruleState = st;
  }
  ['providers','allProviders'].forEach(function(sec) {
   if (out[sec] && typeof out[sec] === 'object') {
    var ps = {};
    Object.keys(out[sec]).forEach(function(k) {
     var item = out[sec][k];
     ps[k] = item && typeof item.proxy === 'string' ? Object.assign({}, item, {proxy: exact(item.proxy)}) : item;
    });
    out[sec] = ps;
   }
  });
  if (out.network && typeof out.network === 'object' && out.network.accessSubRules && typeof out.network.accessSubRules === 'object') {
   var sr = {};
   Object.keys(out.network.accessSubRules).forEach(function(src) {
    sr[src] = Array.isArray(out.network.accessSubRules[src]) ? out.network.accessSubRules[src].map(ruleTarget) : out.network.accessSubRules[src];
   });
   out.network = Object.assign({}, out.network, {accessSubRules: sr});
  }
  return out;
 }
 if (typeof value === 'string') return value === '🚀 Domestic' || value === '🌍 Foreign' ? exact(value) : localizeYaml(value);
 if (Array.isArray(value)) return value.map(function(item) {
  if (item && typeof item === 'object' && typeof item.kind === 'string' && item.kind === 'Proxy group' && typeof item.name === 'string') {
   return Object.assign({}, item, {name: exact(item.name)});
  }
  return item;
 });
 if (value && typeof value === 'object') {
  if ('groups' in value || 'rules' in value || 'policies' in value || 'ruleState' in value) return localizeSummary(value);
  if (typeof value.yaml === 'string' && 'link' in value) {
   return Object.assign({}, value, {yaml: value.yaml.split('\n').map(function(l) { return /^dialer-proxy:/.test(l) ? replaceField(l, 'dialer-proxy') : l; }).join('\n')});
  }
  if ('type' in value && 'name' in value && typeof value['dialer-proxy'] === 'string') {
   return Object.assign({}, value, {'dialer-proxy': exact(value['dialer-proxy'])});
  }
  return value;
 }
 return value;
}
function logText(text) {
 return String(text).split('\n').map(function(line) {
  var match = /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} )(.*)$/.exec(line);
  return match ? match[1] + translate(match[2]) : translate(line);
 }).join('\n');
}
return baseclass.extend({translate: translate, localizeGroups: localizeGroups, logText: logText});
