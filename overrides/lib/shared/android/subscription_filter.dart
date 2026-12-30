import 'dart:convert';
import 'group_ip_filter.dart';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';

const domesticGroup = '🚀 Domestic';
const foreignGroup = '🌍 Foreign';
const defaultSubscriptionFilters = {domesticGroup: '', foreignGroup: ''};
const groupIpFilterPrefix = '# Mclash group-ip-filters: ';
const groupFilterPrefix = '# Mclash group-filters: ';
const groupDirectPrefix = '# Mclash group-direct: ';
const groupRejectPrefix = '# Mclash group-reject: ';
const customGroupFilterPrefix = '# Mclash proxy group [';
const _prefixes = {
  domesticGroup: '# Mclash domestic-filter: ',
  foreignGroup: '# Mclash foreign-filter: '
};

int _groupIndex(YamlMap config, String name) {
  final groups = config['proxy-groups'];
  if (groups is YamlList) {
    final index =
        groups.indexWhere((group) => group is YamlMap && group['name'] == name);
    if (index >= 0) return index;
  }
  throw FormatException('Proxy group $name was not found in the configuration');
}

Map<String, String> readSubscriptionFilters(String content) {
  final config = loadYaml(content) as YamlMap;
  final groups = (config['proxy-groups'] as List? ?? []);
  final names = groups.map((group) => group['name']).toSet();
  final generic =
      content.split('\n').where((line) => line.startsWith(groupFilterPrefix));
  if (generic.isNotEmpty) {
    final result = Map<String, String>.from(
        jsonDecode(generic.first.substring(groupFilterPrefix.length)) as Map)
      ..removeWhere((name, _) => !names.contains(name));
    for (final entry in _prefixes.entries) {
      final lines =
          content.split('\n').where((line) => line.startsWith(entry.value));
      if (result.containsKey(entry.key) && lines.isNotEmpty) {
        result[entry.key] =
            jsonDecode(lines.first.substring(entry.value.length)) as String;
      }
    }
    return result;
  }
  final result = <String, String>{};
  for (final group in groups) {
    final name = group['name'] as String;
    final prefix = _prefixes[name];
    final comments = content
        .split('\n')
        .where((line) => prefix != null && line.startsWith(prefix));
    if (comments.isNotEmpty) {
      result[name] =
          jsonDecode(comments.first.substring(prefix!.length)) as String;
    } else if (defaultSubscriptionFilters.containsKey(name) &&
        group['filter'] is! String && !hasDynamicGroupSource(group)) {
      result[name] = '';
    }
  }
  return result;
}

String readSubscriptionFilter(String content, String groupName) {
  _groupIndex(loadYaml(content) as YamlMap, groupName);
  return readSubscriptionFilters(content)[groupName] ?? '';
}

String writeSubscriptionFilters(String content, Map<String, String> filters) {
  final body = content
      .split('\n')
      .where((line) =>
          !line.startsWith(groupFilterPrefix) &&
          !line.startsWith(customGroupFilterPrefix) &&
          !_prefixes.values.any(line.startsWith) &&
          line != '# Mclash default subscription')
      .join('\n');
  return '$groupFilterPrefix${jsonEncode(filters)}\n$body';
}

Map<String, String> readGroupIpFilters(String content) {
  final lines =
      content.split('\n').where((line) => line.startsWith(groupIpFilterPrefix));
  if (lines.isEmpty) return {};
  return Map<String, String>.from(
      jsonDecode(lines.first.substring(groupIpFilterPrefix.length)) as Map)
    ..removeWhere((_, filter) => !isActiveGroupIpFilter(filter));
}

String writeGroupIpFilters(String content, Map<String, String> filters) {
  final body = content
      .split('\n')
      .where((line) => !line.startsWith(groupIpFilterPrefix))
      .join('\n');
  if (filters.isEmpty) return body;
  return '$groupIpFilterPrefix${jsonEncode(filters)}\n$body';
}

Map<String, bool> readGroupDirectOptions(String content) {
  final names = ((loadYaml(content) as YamlMap)['proxy-groups'] as List? ?? [])
      .map((group) => group['name'])
      .toSet();
  final lines =
      content.split('\n').where((line) => line.startsWith(groupDirectPrefix));
  if (lines.isEmpty) return {};
  return Map<String, bool>.from(
      jsonDecode(lines.first.substring(groupDirectPrefix.length)) as Map)
    ..removeWhere((name, _) => !names.contains(name));
}

String writeGroupDirectOptions(String content, Map<String, bool> options) {
  final body = content
      .split('\n')
      .where((line) => !line.startsWith(groupDirectPrefix))
      .join('\n');
  return '$groupDirectPrefix${jsonEncode(options)}\n$body';
}

Map<String, bool> readGroupRejectOptions(String content) {
  final names = ((loadYaml(content) as YamlMap)['proxy-groups'] as List? ?? [])
      .map((group) => group['name']).toSet();
  final lines = content.split('\n').where((line) => line.startsWith(groupRejectPrefix));
  if (lines.isEmpty) return {};
  return Map<String, bool>.from(jsonDecode(lines.first.substring(groupRejectPrefix.length)) as Map)
    ..removeWhere((name, _) => !names.contains(name));
}

String writeGroupRejectOptions(String content, Map<String, bool> options) {
  final body = content.split('\n').where((line) => !line.startsWith(groupRejectPrefix)).join('\n');
  return '$groupRejectPrefix${jsonEncode(options)}\n$body';
}

List<String> groupBuiltinPolicies(String content, Map? group) {
  if (group == null) return [];
  final members = group['proxies'] as List? ?? [];
  return [
    if (readGroupDirectOptions(content)[group['name']] ?? members.contains('DIRECT')) 'DIRECT',
    if (readGroupRejectOptions(content)[group['name']] ?? members.contains('REJECT')) 'REJECT',
  ];
}

RegExp _compile(String filter) {
  var insensitive = false;
  if (filter.startsWith('(?i)')) {
    insensitive = true;
    filter = filter.substring(4);
  }
  return RegExp(filter, caseSensitive: !insensitive);
}

bool hasProviderSource(Map group) =>
    (group['use'] as List?)?.isNotEmpty == true ||
    group['include-all-providers'] == true ||
    group['include-all'] == true;

bool hasDynamicGroupSource(Map group) =>
    hasProviderSource(group) || group['include-all-proxies'] == true;

bool hasEmptyFallback(Map group) =>
    group['empty-fallback'] is String &&
    (group['empty-fallback'] as String).trim().isNotEmpty;

/// Expressions are kept in comments; Mihomo receives explicit proxy lists.
String applySubscriptionFilters(String content, Map<String, String> filters,
    {bool allowEmpty = false, Set<String>? onlyGroups, bool preserveUse = false}) {
  final config = loadYaml(content) as YamlMap;
  final nodes = config['proxies'];
  if (nodes is! YamlList || (nodes.isEmpty && !allowEmpty)) {
    throw const FormatException('Configuration has no embedded nodes; update subscriptions first');
  }
  final ipFilters = readGroupIpFilters(content);
  final editor = YamlEditor(content);
  final directOptions = readGroupDirectOptions(content);
  for (final groupName in filters.keys) {
    if (onlyGroups != null && !onlyGroups.contains(groupName)) continue;
    final index = _groupIndex(config, groupName);
    final group = config['proxy-groups'][index] as YamlMap;
    final filter = filters[groupName]!;
    final pattern = _compile(filter);
    final selected = <String>[
      ...groupBuiltinPolicies(content, group),
      for (final node in nodes)
        if (pattern.hasMatch(node['name'] as String) && matchesGroupIpFilter(node['server'], ipFilters[groupName], port: node['port'])) node['name'] as String,
    ];
    if (!preserveUse) {
      for (final key in [
        'filter',
        'use',
        'include-all-proxies',
        'include-all',
        'include-all-providers',
        'empty-fallback'
      ]) {
        if (group.containsKey(key)) editor.remove(['proxy-groups', index, key]);
      }
    }
    final hasDynamic = preserveUse && hasDynamicGroupSource(group);
    final hasFallback = preserveUse && hasEmptyFallback(group);
    if (selected.isEmpty && !hasDynamic && !hasFallback && (ipFilters.containsKey(groupName) || directOptions[groupName] == false || readGroupRejectOptions(content)[groupName] == false) && !allowEmpty) {
      throw FormatException('No nodes match $groupName; adjust the IP filter or regex, or add a built-in policy');
    }
    if (group.containsKey('proxies') || selected.isNotEmpty || !hasDynamic) {
      editor.update(['proxy-groups', index, 'proxies'],
          selected.isEmpty && !hasDynamic
              ? [hasFallback ? (group['empty-fallback'] as String).trim() : 'DIRECT']
              : selected);
    }
  }
  return writeSubscriptionFilters(editor.toString(), filters);
}

String refreshIpFilteredGroups(String content) {
  final names = readGroupIpFilters(content).keys.toSet();
  return names.isEmpty
      ? content
      : applySubscriptionFilters(content, readSubscriptionFilters(content),
          onlyGroups: names, preserveUse: true);
}

String editSubscriptionFilter(String content, String groupName, String filter) {
  return applySubscriptionFilters(
    content,
    {
      ...readSubscriptionFilters(content),
      groupName: filter.trim(),
    },
    onlyGroups: {groupName},
    preserveUse: true,
  );
}
