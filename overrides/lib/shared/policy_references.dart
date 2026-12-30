import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';

String? _dnsTarget(String value) {
  final hash = value.indexOf('#');
  if (hash < 0) return null;
  final target = value.substring(hash + 1).split('&').first;
  try { return Uri.decodeComponent(target); } catch (_) { return target; }
}
List<Map<String,String>> policyReferences(Map config, String name) {
  final found = <Map<String,String>>[];
  void add(String kind, [Object? item]) => found.add({'kind':kind, if (item != null) 'name':item.toString()});
  for (final section in ['proxies','proxy-groups','listeners']) {
    for (final item in config[section] as List? ?? []) {
      if (item is! Map || (section == 'proxy-groups' && item['name'] == name)) continue;
      final fields = section == 'listeners' ? ['proxy'] : section == 'proxies' ? ['dialer-proxy'] : ['dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'];
      if (fields.any((key)=>item[key] == name) || (section == 'proxy-groups' && (item['proxies'] as List? ?? []).contains(name))) {
        add(section == 'proxies' ? 'Node' : section == 'listeners' ? 'Listener' : 'Proxy group',item['name']);
      }
    }
  }
  for (final section in ['proxy-providers','rule-providers']) {
    for (final entry in (config[section] as Map? ?? {}).entries) {
      final item = entry.value;
      if (item is Map && (item['proxy'] == name || (item['override'] is Map && item['override']['dialer-proxy'] == name) ||
          (section == 'proxy-providers' && (item['payload'] as List? ?? []).any((node)=>node is Map && node['dialer-proxy'] == name)))) {
        add(section == 'proxy-providers' ? 'Proxy provider' : 'Rule provider',entry.key);
      }
    }
  }
  bool dnsUses(Object? value) {
    if (value is Map) return value.values.any(dnsUses);
    if (value is List) return value.any(dnsUses);
    return value is String && _dnsTarget(value) == name;
  }
  if (dnsUses(config['dns'])) add('DNS');
  return found;
}
String renamePolicyReferences(String content, String oldName, String name) {
  final config = loadYaml(content) as Map;
  final editor = YamlEditor(content);
  void set(List<Object> path, String value) => editor.update(path,wrapAsYamlNode(value,scalarStyle:ScalarStyle.SINGLE_QUOTED));
  for (final section in ['proxies','proxy-groups','listeners']) {
    final items = config[section] as List? ?? [];
    for (var i=0;i<items.length;i++) {
      final item=items[i];
      if (item is! Map) continue;
      final fields = section == 'listeners' ? ['proxy'] : section == 'proxies' ? ['dialer-proxy'] : ['dialer-proxy','mclash-chain-upstream','empty-fallback','default-selected'];
      for (final key in fields) {
        if (item[key] == oldName) set([section,i,key],name);
      }
      if (section == 'proxy-groups' && item['proxies'] is List) {
        final members=item['proxies'] as List;
        for(var j=0;j<members.length;j++) { if(members[j]==oldName) set([section,i,'proxies',j],name); }
      }
    }
  }
  for (final section in ['proxy-providers','rule-providers']) {
    for (final entry in (config[section] as Map? ?? {}).entries) {
      final item=entry.value;
      if (item is! Map) continue;
      if(item['proxy']==oldName) set([section,entry.key as String,'proxy'],name);
      if(item['override'] is Map && item['override']['dialer-proxy']==oldName) set([section,entry.key as String,'override','dialer-proxy'],name);
      if(section == 'proxy-providers') {
        final nodes=item['payload'] as List? ?? [];
        for(var i=0;i<nodes.length;i++) {
          if(nodes[i] is Map && nodes[i]['dialer-proxy']==oldName) set([section,entry.key as String,'payload',i,'dialer-proxy'],name);
        }
      }
    }
  }
  void renameDns(Object? value,List<Object> path) {
    if(value is Map) { for(final e in value.entries) { renameDns(e.value,[...path,e.key as String]); } }
    else if(value is List) { for(var i=0;i<value.length;i++) { renameDns(value[i],[...path,i]); } }
    else if(value is String && _dnsTarget(value)==oldName) {
      final hash=value.indexOf('#'), suffix=value.substring(value.indexOf('#')+1);
      final end=suffix.indexOf('&'), target=end<0?suffix:suffix.substring(0,end);
      final replacement=target==oldName && !RegExp(r'[&#%+]').hasMatch(name)?name:Uri.encodeComponent(name);
      set(path,value.substring(0,hash+1)+replacement+(end<0?'':suffix.substring(end)));
    }
  }
  renameDns(config['dns'],['dns']);
  return editor.toString();
}
