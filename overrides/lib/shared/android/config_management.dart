import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import 'subscription_filter.dart';
import 'subscription_host.dart' show isSubscriptionHostComment;
import 'group_ip_filter.dart';
import 'proxy_chain.dart';
import '../policy_references.dart';

const builtinPolicies = [
  'DIRECT',
  'REJECT',
  'REJECT-DROP',
  'PASS',
  'COMPATIBLE'
];

bool isProtectedConfigGroup(String? name) =>
    name == domesticGroup || name == foreignGroup;

const _configActionSections = {
  'addNode': 'proxies',
  'host': 'proxies',
  'prependProxy': 'proxies',
  'groups': 'proxy-groups',
  'rules': 'rules',
};

/// Follow the YAML section order; missing sections use the default order.
List<String> configActionOrder(String content) {
  final config = loadYaml(content);
  final sections = <String>{
    if (config is YamlMap)
      for (final key in config.keys)
        if (_configActionSections.containsValue(key)) key as String,
    ..._configActionSections.values,
  };
  return [
    for (final section in sections)
      for (final entry in _configActionSections.entries)
        if (entry.value == section) ...[
          if (entry.key == 'rules') 'ruleProviders',
          entry.key,
        ],
  ];
}

List<String> configPolicies(String content) {
  final config = loadYaml(content) as YamlMap;
  return [
    ...builtinPolicies,
    for (final group in config['proxy-groups'] as List? ?? [])
      group['name'] as String,
    for (final node in config['proxies'] as List? ?? []) node['name'] as String
  ];
}

List<String> configRules(String content) =>
    List<String>.from((loadYaml(content) as YamlMap)['rules'] as List? ?? []);

dynamic _plain(dynamic value) {
  if (value is Map) {
    return <String, dynamic>{
      for (final entry in value.entries)
        entry.key as String: _plain(entry.value)
    };
  }
  if (value is List) return [for (final item in value) _plain(item)];
  return value;
}

List<Map<String, dynamic>> configGroups(String content) => [
      for (final group
          in (loadYaml(content) as YamlMap)['proxy-groups'] as List? ?? [])
        _plain(group) as Map<String, dynamic>
    ];

/// Reorder existing groups without changing their settings or references.
String reorderConfigGroups(String content, List<String> names) {
  final groups = configGroups(content);
  final byName = {for (final group in groups) group['name'] as String: group};
  if (names.length != groups.length ||
      names.toSet().length != names.length ||
      names.any((name) => !byName.containsKey(name))) {
    throw const FormatException('Proxy group order must contain every existing group exactly once');
  }
  return (YamlEditor(content)
        ..update(['proxy-groups'], [for (final name in names) byName[name]!]))
      .toString();
}

String ruleType(String rule) => rule.split(',').first.trim().toUpperCase();

bool isSubRule(String rule) => ruleType(rule) == 'SUB-RULE';

bool isMatchRule(String rule) => ruleType(rule) == 'MATCH';

int rulePolicyIndex(List<String> parts) {
  if (parts.length < 2) return 0;
  final type = parts.first.trim().toUpperCase();
  if (type == 'SUB-RULE') return 0;
  if (type == 'MATCH') return parts.length >= 2 ? 1 : 0;
  return parts.length >= 3 ? 2 : 0;
}

({int start, int end})? rulePolicySpan(String rule) {
  final spans = _splitRuleFields(rule);
  if (spans.length < 2) return null;
  final type = rule.substring(spans[0].start, spans[0].end).trim().toUpperCase();
  if (type == 'SUB-RULE') return null;
  if (type == 'MATCH') return spans.length >= 2 ? spans[1] : null;
  return spans.length >= 3 ? spans[2] : null;
}

String? rulePolicy(String rule) {
  final span = rulePolicySpan(rule);
  if (span == null) return null;
  final value = rule.substring(span.start, span.end).trim();
  return value.isEmpty ? null : value;
}

String replaceRulePolicy(String rule, String oldName, String newName) {
  final span = rulePolicySpan(rule);
  if (span == null) return rule;
  final raw = rule.substring(span.start, span.end);
  if (raw.trim() != oldName) return rule;
  final lead = raw.length - raw.trimLeft().length;
  final trail = raw.length - raw.trimRight().length;
  return rule.substring(0, span.start + lead) + newName + rule.substring(span.end - trail);
}

const _logicalRuleTypes = {'AND', 'OR', 'NOT'};

List<({int start, int end})> _splitTopLevelRule(String input) {
  final spans = <({int start, int end})>[];
  var depth = 0, start = 0;
  for (var i = 0; i < input.length; i++) {
    final ch = input.codeUnitAt(i);
    if (ch == 40) {
      depth++;
    } else if (ch == 41 && depth > 0) {
      depth--;
    } else if (ch == 44 && depth == 0) {
      spans.add((start: start, end: i));
      start = i + 1;
    }
  }
  spans.add((start: start, end: input.length));
  return spans;
}

List<({int start, int end})> _splitPlainRule(String input) {
  final spans = <({int start, int end})>[];
  var start = 0;
  for (var i = 0; i < input.length; i++) {
    if (input.codeUnitAt(i) == 44) {
      spans.add((start: start, end: i));
      start = i + 1;
    }
  }
  spans.add((start: start, end: input.length));
  return spans;
}

List<({int start, int end})> _splitRuleFields(String input) {
  final firstComma = input.indexOf(',');
  if (firstComma < 0) return [(start: 0, end: input.length)];
  final type = input.substring(0, firstComma).trim().toUpperCase();
  if (_logicalRuleTypes.contains(type) || type == 'SUB-RULE') {
    return _splitTopLevelRule(input);
  }
  return _splitPlainRule(input);
}

String _walkRuleSets(
  String input, {
  void Function(String name)? onFound,
  String? oldName,
  String? newName,
}) {
  final spans = _splitRuleFields(input);
  if (spans.isEmpty) return input;
  final first = input.substring(spans[0].start, spans[0].end).trim().toUpperCase();
  if (first == 'RULE-SET' && spans.length >= 2) {
    final rawStart = spans[1].start;
    final rawEnd = spans[1].end;
    final raw = input.substring(rawStart, rawEnd);
    final trimmed = raw.trim();
    if (trimmed.isNotEmpty) {
      if (onFound != null) onFound(trimmed);
      if (oldName != null && newName != null && trimmed == oldName) {
        final lead = raw.length - raw.trimLeft().length;
        final trail = raw.length - raw.trimRight().length;
        return input.substring(0, rawStart + lead) +
            newName +
            input.substring(rawEnd - trail);
      }
    }
    return input;
  }
  if (first == 'SUB-RULE' && spans.length >= 2) {
    final condStart = spans[1].start;
    final condEnd = spans[1].end;
    final rawCond = input.substring(condStart, condEnd);
    final lead = rawCond.length - rawCond.trimLeft().length;
    final trail = rawCond.length - rawCond.trimRight().length;
    final inner = rawCond.substring(lead, rawCond.length - trail);
    if (inner.startsWith('(') && inner.endsWith(')') && inner.length >= 2) {
      final sub = inner.substring(1, inner.length - 1);
      final nextSub = _walkRuleSets(sub, onFound: onFound, oldName: oldName, newName: newName);
      if (nextSub != sub) {
        return input.substring(0, condStart + lead + 1) +
            nextSub +
            input.substring(condEnd - trail - 1);
      }
    }
    return input;
  }
  if (_logicalRuleTypes.contains(first) && spans.length >= 2) {
    final condStart = spans[1].start;
    final condEnd = spans[1].end;
    final rawCond = input.substring(condStart, condEnd);
    final lead = rawCond.length - rawCond.trimLeft().length;
    final trail = rawCond.length - rawCond.trimRight().length;
    final inner = rawCond.substring(lead, rawCond.length - trail);
    if (inner.startsWith('(') && inner.endsWith(')') && inner.length >= 2) {
      final body = inner.substring(1, inner.length - 1);
      final parts = _splitTopLevelRule(body);
      final buffer = StringBuffer();
      var cursor = 0;
      var changed = false;
      for (final part in parts) {
        final rawPart = body.substring(part.start, part.end);
        final pLead = rawPart.length - rawPart.trimLeft().length;
        final pTrail = rawPart.length - rawPart.trimRight().length;
        final pInner = rawPart.substring(pLead, rawPart.length - pTrail);
        if (pInner.startsWith('(') && pInner.endsWith(')') && pInner.length >= 2) {
          final sub = pInner.substring(1, pInner.length - 1);
          final nextSub = _walkRuleSets(sub, onFound: onFound, oldName: oldName, newName: newName);
          if (nextSub != sub) {
            buffer.write(body.substring(cursor, part.start + pLead + 1));
            buffer.write(nextSub);
            cursor = part.end - pTrail - 1;
            changed = true;
          }
        }
      }
      if (changed) {
        buffer.write(body.substring(cursor));
        return input.substring(0, condStart + lead + 1) +
            buffer.toString() +
            input.substring(condEnd - trail - 1);
      }
    }
  }
  return input;
}

Set<String> ruleSetNamesInRules(Iterable<String> rules) {
  final found = <String>{};
  for (final rule in rules) {
    _walkRuleSets(rule, onFound: found.add);
  }
  return found;
}

bool ruleReferencesProvider(String rule, String name) {
  var found = false;
  _walkRuleSets(rule, onFound: (candidate) {
    if (candidate == name) found = true;
  });
  return found;
}

String renameRuleSetInRule(String rule, String oldName, String newName) =>
    _walkRuleSets(rule, oldName: oldName, newName: newName);

String updateConfigRules(String content, List<String> rules) {
  for (final rule in rules) {
    final parts = rule.split(',');
    if (parts.length < 2 || parts.any((part) => part.trim().isEmpty)) {
      throw const FormatException('Invalid rule format');
    }
    // SUB-RULE targets a sub-rule section rather than a proxy policy.
    if (!isSubRule(rule)) {
      final target = rulePolicy(rule);
      if (target == null || !configPolicies(content).contains(target)) {
        throw const FormatException('Rule target does not exist; select a valid node or proxy group');
      }
    }
  }
  final editor = YamlEditor(content)..update(['rules'], rules);
  return editor.toString();
}

void _validateGraph(String content) {
  final config = loadYaml(content) as YamlMap;
  final graph = <String, List<String>>{
    for (final group in configGroups(content))
      group['name'] as String:
          List<String>.from(group['proxies'] as List? ?? []),
    for (final node in config['proxies'] as List? ?? [])
      if (node['dialer-proxy'] is String)
        node['name'] as String: [node['dialer-proxy'] as String],
  };
  final active = <String>{}, complete = <String>{};
  void visit(String name) {
    if (active.contains(name)) throw const FormatException('Proxy groups or chains form a cycle');
    if (!complete.add(name)) return;
    active.add(name);
    for (final child in graph[name] ?? <String>[]) {
      visit(child);
    }
    active.remove(name);
  }

  for (final name in graph.keys) {
    visit(name);
  }
}

String updateConfigGroup(String content, Map<String, dynamic> group,
    {String? oldName, String? filter, String? ipFilter, bool? includeDirect, bool? includeReject}) {
  final name = (group['name'] as String).trim();
  if (isProtectedConfigGroup(oldName) && name != oldName) {
    throw const FormatException('Domestic and Foreign proxy groups cannot be renamed');
  }
  if (name.isEmpty || name.contains(',') || name.contains('\n')) {
    throw const FormatException('Proxy group name must not be empty or contain commas or newlines');
  }
  if (readProxyChainGroups(content).containsKey(oldName)) {
    throw const FormatException('Chain groups are managed by Proxy chains');
  }
  final policies = configPolicies(content).where((value) => value != oldName);
  if (policies.contains(name) || name == 'GLOBAL') {
    throw const FormatException('Name conflicts with an existing node or proxy group');
  }
  final groups = configGroups(content);
  final index = groups.indexWhere((item) => item['name'] == oldName);
  final hasDynamic = hasDynamicGroupSource(group) || hasEmptyFallback(group);
  final hadProxiesKey = index >= 0 && groups[index].containsKey('proxies');
  final members = index >= 0
      ? List<String>.from(groups[index]['proxies'] as List? ?? [])
      : savedProxyNodeNames(content);
  if (group['proxies'] is List) {
    final requested = List<String>.from(group['proxies'] as List);
    if (requested.length != members.length ||
        requested
            .asMap()
            .entries
            .any((entry) => entry.value != members[entry.key])) {
      throw const FormatException('Proxy group members can only be changed through the node matching regex');
    }
  }
  if (members.isEmpty && !hasDynamic && !hadProxiesKey) members.add('DIRECT');
  if (members.contains(name) ||
      members.contains(oldName) ||
      members.any((member) => !configPolicies(content).contains(member))) {
    throw const FormatException('Invalid proxy group members');
  }
  if (includeDirect != null) {
    members.removeWhere((member) => member == 'DIRECT');
    if (includeDirect) members.insert(0, 'DIRECT');
  }
  if (includeReject != null) {
    members.removeWhere((member) => member == 'REJECT');
    if (includeReject) members.insert(members.contains('DIRECT') ? 1 : 0, 'REJECT');
  }
  if ((includeDirect != null || includeReject != null) && members.isEmpty && filter == null && ipFilter == null && !hasDynamic) {
    throw const FormatException('Proxy group has no nodes; adjust the regex or add a built-in policy');
  }
  final updated = {
    ...group,
    'name': name,
    if (group['proxies'] is List || hadProxiesKey || members.isNotEmpty || !hasDynamic)
      'proxies': members,
  };
  if (index < 0) {
    groups.add(updated);
  } else {
    groups[index] = updated;
  }
  final editor = YamlEditor(content);
  if (oldName != null && oldName != name) {
    for (final item in groups) {
      if (item['proxies'] is List) {
        item['proxies'] = [
          for (final member in item['proxies'])
            member == oldName ? name : member
        ];
      }
    }
    editor.update([
      'rules'
    ], [
      for (final rule in configRules(content))
        replaceRulePolicy(rule, oldName, name)
    ]);
    final subRules = (loadYaml(content) as YamlMap)['sub-rules'] as Map? ?? {};
    for (final entry in subRules.entries) {
      editor.update([
        'sub-rules',
        entry.key
      ], [
        for (final rule in entry.value as List)
          replaceRulePolicy(rule as String, oldName, name)
      ]);
    }
    final nodes = (loadYaml(content) as YamlMap)['proxies'] as List? ?? [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i]['dialer-proxy'] == oldName) {
        editor.update(['proxies', i, 'dialer-proxy'], name);
      }
    }
  }
  editor.update(['proxy-groups'], groups);
  final filters = readSubscriptionFilters(content);
  if (oldName != null && oldName != name && filters.containsKey(oldName)) {
    filters[name] = filters.remove(oldName)!;
  }
  if (index < 0) filters[name] = '';
  var result = writeSubscriptionFilters(editor.toString(), filters);
  final directOptions = readGroupDirectOptions(content);
  if (oldName != null &&
      oldName != name &&
      directOptions.containsKey(oldName)) {
    directOptions[name] = directOptions.remove(oldName)!;
  }
  if (includeDirect != null) directOptions[name] = includeDirect;
  if (directOptions.isNotEmpty) {
    result = writeGroupDirectOptions(result, directOptions);
  }
  final rejectOptions = readGroupRejectOptions(content);
  if (oldName != null && oldName != name && rejectOptions.containsKey(oldName)) {
    rejectOptions[name] = rejectOptions.remove(oldName)!;
  }
  if (includeReject != null) rejectOptions[name] = includeReject;
  if (rejectOptions.isNotEmpty) result = writeGroupRejectOptions(result, rejectOptions);
  final ipFilters = readGroupIpFilters(content);
  final previousIp = oldName == null ? null : ipFilters.remove(oldName);
  final nextIp = ipFilter ?? previousIp;
  if (nextIp != null && nextIp.isNotEmpty && !isActiveGroupIpFilter(nextIp)) {
    throw const FormatException('Invalid IP filter or port list');
  }
  if (nextIp != null && isActiveGroupIpFilter(nextIp)) ipFilters[name] = nextIp;
  result = writeGroupIpFilters(result, ipFilters);
  if (filter != null || ipFilter != null) result = editSubscriptionFilter(result, name, filter ?? filters[name] ?? '');
  _validateGraph(result);
  return result;
}

String deleteConfigGroup(String content, String name) {
  if (isProtectedConfigGroup(name)) {
    throw const FormatException('Domestic and Foreign proxy groups cannot be deleted');
  }
  if (readProxyChainGroups(content).containsKey(name)) {
    throw const FormatException('Chain groups are managed by Proxy chains');
  }
  final config = loadYaml(content) as YamlMap;
  final groups = configGroups(content);
  final subRules = config['sub-rules'] as Map? ?? {};
  if (policyReferences(config,name).isNotEmpty) throw const FormatException('This group is still referenced by rules, groups or chains; update those references first');
  final referenced = groups.any((group) =>
          group['name'] != name &&
          ((group['proxies'] as List? ?? []).contains(name) || group['mclash-chain-upstream'] == name)) ||
      (config['proxies'] as List? ?? [])
          .any((node) => node['dialer-proxy'] == name) ||
      [
        ...configRules(content),
        for (final rules in subRules.values) ...List<String>.from(rules as List)
      ].any((rule) => rulePolicy(rule) == name);
  if (referenced) throw const FormatException('This group is still referenced by rules, groups or chains; update those references first');
  final editor = YamlEditor(content)
    ..update(['proxy-groups'],
        groups.where((group) => group['name'] != name).toList());
  final result = writeSubscriptionFilters(
      writeGroupIpFilters(editor.toString(), readGroupIpFilters(content)..remove(name)), readSubscriptionFilters(content)..remove(name));
  final withReject = content.contains(groupRejectPrefix)
      ? writeGroupRejectOptions(result, readGroupRejectOptions(content)..remove(name)) : result;
  return content.contains(groupDirectPrefix)
      ? writeGroupDirectOptions(
          withReject, readGroupDirectOptions(content)..remove(name))
      : withReject;
}

/// Match visible profile metadata to the same actions used by the config menu.
String orderRuntimeMetadata(String content, {String? profileContent}) {
  final source = profileContent ?? content;
  final actions = configActionOrder(source);
  final sets = readProxyChainSets(source);
  final lines =
      runtimeProxyChainComments(content, profileContent: source).split('\n');
  String? action(String line) {
    if (line.startsWith('# Mclash manual-nodes: ')) return 'addNode';
    if (isSubscriptionHostComment(line)) return 'host';
    if (line.startsWith(frontChainPrefix)) return 'prependProxy';
    if (line.startsWith(backChainPrefix)) return 'prependProxy';
    if (line.startsWith(numberedChainPrefix)) {
      final id = line.substring(numberedChainPrefix.length).split(':').first;
      return sets[id]?.containsKey('back') == true
          ? 'prependProxy'
          : 'prependProxy';
    }
    if (line.startsWith('# Mclash node-chains: ')) return 'prependProxy';
    if (line.startsWith('# Mclash chain-groups: ')) return 'groups';
    if (line.startsWith(groupFilterPrefix) || line.startsWith(groupIpFilterPrefix)) return 'groups';
    return null;
  }

  final metadata = [
    for (var index = 0; index < lines.length; index++)
      if (lines[index].startsWith('# Mclash '))
        (index, lines[index].trimRight())
  ];
  num rank(String line) {
    if (line.startsWith(groupFilterPrefix)) {
      return actions.indexOf('groups') + 0.1;
    }
    if (line.startsWith(backChainPrefix)) {
      return actions.indexOf("prependProxy") + 0.5;
    }
    final value = action(line);
    return value == null ? actions.length : actions.indexOf(value);
  }

  int chainId(String line) {
    final prefix = proxyChainCommentPrefix(line);
    if (prefix == null) return 0;
    final id = line.substring(prefix.length).split(':').first;
    return int.tryParse(id) ?? 0;
  }

  metadata.sort((a, b) {
    final byAction = rank(a.$2).compareTo(rank(b.$2));
    if (byAction != 0) return byAction;
    final byId = chainId(a.$2).compareTo(chainId(b.$2));
    return byId != 0 ? byId : a.$1.compareTo(b.$1);
  });
  final body = lines.where((line) => !line.startsWith('# Mclash ')).join('\n');
  return '${metadata.map((entry) => '${entry.$2}\n').join()}$body';
}
