import 'dart:convert';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import 'group_proxy_chain.dart';
const groupChainStatePrefix = '# Mclash group-chain-state: ';
const _fields = ['proxies','use','include-all','include-all-proxies','include-all-providers','exclude-filter','default-selected','empty-fallback',groupChainUpstreamKey];
dynamic _plain(dynamic x) => jsonDecode(jsonEncode(x));
String restoreGroupChainSource(String content) {
  Map? state;
  for (final line in content.split('\n')) { if (line.startsWith(groupChainStatePrefix)) state = jsonDecode(line.substring(groupChainStatePrefix.length)) as Map; }
  if (state == null) return content;
  final config = _plain(loadYaml(content)) as Map;
  for (final section in ['proxies','proxy-groups']) {
    final added = state[section] as List;
    final list = config[section] as List? ?? [];
    list.removeWhere((e)=>added.contains(e['name']));
    if (section == 'proxy-groups') {
      for (final group in list) {
        final saved = (state['original'] as Map)[group['name']];
        if (saved is! Map) continue;
        for (final key in _fields) { if (saved.containsKey(key)) group[key] = saved[key]; else group.remove(key); }
      }
    }
    config[section] = list;
  }
  final providers = config['proxy-providers'] as Map? ?? {};
  for (final name in state['proxy-providers'] as List) { providers.remove(name); }
  if (providers.isNotEmpty) config['proxy-providers'] = providers; else config.remove('proxy-providers');
  final editor = YamlEditor(content.split('\n').where((l)=>!l.startsWith(groupChainStatePrefix)).join('\n'));
  for (final section in ['proxies','proxy-groups','proxy-providers']) {
    if (config.containsKey(section)) editor.update([section],config[section]);
    else if ((loadYaml(content) as Map).containsKey(section)) editor.remove([section]);
  }
  return editor.toString();
}
String materializeGroupChains(String content) {
  final original = loadYaml(content);
  if (original is! Map) return content;
  final groups = original['proxy-groups'] as List? ?? [];
  if (!groups.any((g)=>g is Map && g.containsKey(groupChainUpstreamKey))) return content;
  final result = applyGroupProxyChains(content), runtime = loadYaml(result) as Map;
  final state = <String,dynamic>{'original':{}};
  for (final section in ['proxies','proxy-groups']) {
    final existing = {for (final e in original[section] as List? ?? []) e['name']};
    state[section] = [for (final e in runtime[section] as List? ?? []) if (!existing.contains(e['name'])) e['name']];
  }
  state['proxy-providers'] = [for (final name in (runtime['proxy-providers'] as Map? ?? {}).keys) if (!(original['proxy-providers'] as Map? ?? {}).containsKey(name)) name];
  for (final group in groups) { state['original'][group['name']] = {for (final key in _fields) if (group.containsKey(key)) key:_plain(group[key])}; }
  return '$groupChainStatePrefix${jsonEncode(state)}\n$result';
}
