import 'dart:convert';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import 'access.dart';
import '../lib/shared/android/config_management.dart';
const statePrefix = '# Mclash rule-state: ';
const defaultRuleData = "{\"rules\":[{\"text\":\"RULE-SET,geosite-ads,REJECT\",\"enabled\":false},{\"text\":\"AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((RULE-SET,geosite-cn)))),REJECT\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-ai,🌍 Foreign\",\"enabled\":true},{\"text\":\"RULE-SET,geosite-youtube,🌍 Foreign\",\"enabled\":true},{\"text\":\"RULE-SET,geosite-telegram,🌍 Foreign\",\"enabled\":true},{\"text\":\"RULE-SET,geoip-telegram,🌍 Foreign,no-resolve\",\"enabled\":true},{\"text\":\"RULE-SET,geosite-google,🌍 Foreign\",\"enabled\":true},{\"text\":\"RULE-SET,geosite-github,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-microsoft-cn,🚀 Domestic\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-apple-cn,🚀 Domestic\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-steam-cn,🚀 Domestic\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-steam,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-tiktok,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-netflix,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-spotify,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-twitter,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-facebook,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-instagram,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-discord,🌍 Foreign\",\"enabled\":false},{\"text\":\"RULE-SET,geosite-cn,🚀 Domestic\",\"enabled\":true},{\"text\":\"RULE-SET,geosite-non-cn,🌍 Foreign\",\"enabled\":true},{\"text\":\"RULE-SET,geoip-cn,🚀 Domestic,no-resolve\",\"enabled\":true},{\"text\":\"MATCH,🌍 Foreign\",\"enabled\":true}],\"providers\":{\"geosite-ai\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-ai.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-youtube\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/youtube.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-youtube.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-telegram\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/telegram.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-telegram.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geoip-telegram\":{\"type\":\"http\",\"behavior\":\"ipcidr\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/telegram.mrs\",\"path\":\"/etc/mclash/ruleset/geoip-telegram.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-google\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-google.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-cn\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-non-cn\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-non-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geoip-cn\":{\"type\":\"http\",\"behavior\":\"ipcidr\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs\",\"path\":\"/etc/mclash/ruleset/geoip-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400},\"geosite-ads\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ads-all.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-ads.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-github\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-github.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-microsoft-cn\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft@cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-microsoft-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-apple-cn\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple@cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-apple-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-steam-cn\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam@cn.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-steam-cn.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-steam\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-steam.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-tiktok\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tiktok.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-tiktok.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-netflix\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/netflix.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-netflix.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-spotify\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/spotify.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-spotify.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-twitter\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/twitter.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-twitter.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-facebook\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/facebook.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-facebook.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-instagram\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/instagram.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-instagram.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true},\"geosite-discord\":{\"type\":\"http\",\"behavior\":\"domain\",\"format\":\"mrs\",\"url\":\"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/discord.mrs\",\"path\":\"/etc/mclash/ruleset/geosite-discord.mrs\",\"proxy\":\"🌍 Foreign\",\"interval\":86400,\"mclash-disabled\":true}}}";
Map ruleDefaults() => jsonDecode(defaultRuleData) as Map;
Map readRuleState(String content) {
  final active = accessUserRules(content);
  Map state = {};
  for (final line in content.split('\n')) {
    if (line.startsWith(statePrefix)) state = jsonDecode(line.substring(statePrefix.length)) as Map;
  }
  final entries = List<Map>.from(state['rules'] ?? []);
  final savedActive = [for (final e in entries) if (e['enabled'] != false) e['text']];
  if (jsonEncode(savedActive) != jsonEncode(active)) {
    final disabled = [for (final e in entries) if (e['enabled'] == false) e];
    return {'rules':[...disabled, for (final r in active) {'text':r,'enabled':true}], 'providers':state['providers'] ?? {}};
  }
  return {'rules':entries,'providers':state['providers'] ?? {}};
}
Map allRuleProviders(String content) => {
  ...readRuleState(content)['providers'] as Map,
  ...jsonDecode(jsonEncode((loadYaml(content) as Map)['rule-providers'] ?? {})) as Map,
};
String storeRuleState(String content, Map state) =>
  '$statePrefix${jsonEncode(state)}\n${content.split('\n').where((s)=>!s.startsWith(statePrefix)).join('\n')}';
final _dnsRuleSetPrefix = RegExp(r'^rule-set:', caseSensitive: false);

bool isDnsFakeIpRuleMode(Map dns) =>
    '${dns['fake-ip-filter-mode'] ?? ''}'.trim().toLowerCase() == 'rule';

List<String> dnsRuleSetNames(String entry) {
  if (!_dnsRuleSetPrefix.hasMatch(entry)) return const [];
  return entry.substring('rule-set:'.length).split(',').where((part) => part.isNotEmpty).toList();
}

String renameDnsRuleSet(String entry, String oldName, String newName) {
  if (!_dnsRuleSetPrefix.hasMatch(entry)) return entry;
  final prefix = entry.substring(0, 'rule-set:'.length);
  final parts = entry.substring('rule-set:'.length).split(',');
  var changed = false;
  for (var i = 0; i < parts.length; i++) {
    if (parts[i] == oldName) {
      parts[i] = newName;
      changed = true;
    }
  }
  return changed ? '$prefix${parts.join(',')}' : entry;
}

Set<String> dnsRuleSetProviders(dynamic dns) {
  final found = <String>{};
  if (dns is! Map) return found;
  for (final key in const ['nameserver-policy', 'proxy-server-nameserver-policy']) {
    final policies = dns[key];
    if (policies is Map) {
      for (final policyKey in policies.keys) {
        found.addAll(dnsRuleSetNames('$policyKey'));
      }
    }
  }
  final filter = dns['fake-ip-filter'];
  if (filter is List) {
    final ruleMode = isDnsFakeIpRuleMode(dns);
    for (final item in filter) {
      if (item is String) {
        found.addAll(ruleMode ? ruleSetNamesInRules([item]) : dnsRuleSetNames(item));
      }
    }
  }
  return found;
}

String applyRuleEntries(String content, List<Map> entries, {Map? providers}) {
  bool match(Map e) => isMatchRule(e['text'] as String);
  if (entries.where(match).length != 1) throw const FormatException('Keep exactly one MATCH fallback rule');
  entries = [for (final e in entries) if (!match(e)) e, for (final e in entries) if (match(e)) {...e,'enabled':true}];
  final all = providers ?? allRuleProviders(content);
  final active = [for (final e in entries) if (e['enabled'] != false) e['text'] as String];
  final needed = <String>{...ruleSetNamesInRules(active)};
  final config = loadYaml(content) as Map;
  final sub = config['sub-rules'];
  if (sub is Map) {
    for (final rules in sub.values) {
      if (rules is List) {
        needed.addAll(ruleSetNamesInRules(rules.whereType<String>()));
      }
    }
  }
  needed.addAll(dnsRuleSetProviders(config['dns']));
  for (final name in needed) { if (!all.containsKey(name)) throw FormatException('Missing rule provider: $name'); }
  final enabled = <String,dynamic>{}, disabled = <String,dynamic>{};
  for (final entry in all.entries) {
    final p = Map<String,dynamic>.from(entry.value as Map);
    if (needed.contains(entry.key)) p.remove('mclash-disabled');
    if (p['mclash-disabled'] == true) disabled['${entry.key}'] = p;
    else enabled['${entry.key}'] = p;
  }
  final editor = YamlEditor(content)..update(['rule-providers'],enabled);
  final updated = updateConfigRules(editor.toString(),active);
  return storeRuleState(updated, {'rules':entries,'providers':disabled});
}
