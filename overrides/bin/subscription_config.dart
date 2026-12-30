import 'dart:convert';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import '../lib/shared/android/subscription_filter.dart';
import '../lib/shared/android/config_management.dart' show rulePolicy;
import '../lib/shared/android/subscription_host.dart';
import '../lib/shared/android/node_link.dart';
import '../lib/shared/android/proxy_chain.dart';

const subscriptionOwnersPrefix = '# Mclash OpenWrt subscription-owners: ';

Map<String, String>? readSubscriptionOwners(String content) {
  for (final line in content.split('\n')) {
    if (line.startsWith(subscriptionOwnersPrefix)) {
      final decoded = jsonDecode(line.substring(subscriptionOwnersPrefix.length));
      if (decoded is Map) {
        return {
          for (final entry in decoded.entries)
            if (entry.key is String && entry.value is String)
              entry.key as String: entry.value as String
        };
      }
    }
  }
  return null;
}

String writeSubscriptionOwners(String content, Map<String, String>? owners) {
  final body = content
      .split('\n')
      .where((line) => !line.startsWith(subscriptionOwnersPrefix))
      .join('\n');
  if (owners == null || owners.isEmpty) return body;
  return '$subscriptionOwnersPrefix${jsonEncode(owners)}\n$body';
}

Object? _plainSubscriptionValue(Object? value) {
  if (value is Map) {
    return {
      for (final entry in value.entries)
        entry.key: _plainSubscriptionValue(entry.value)
    };
  }
  if (value is List) return value.map(_plainSubscriptionValue).toList();
  return value;
}

/// Render each proxy as one flow-style map without changing its values.
String formatProxyNodes(String content) {
  final config = loadYaml(content);
  final nodes = config is Map ? config['proxies'] : null;
  if (nodes is! List || nodes.isEmpty) return content;
  return (YamlEditor(content)..update(['proxies'], [
    for (final node in nodes)
      wrapAsYamlNode(_plainSubscriptionValue(node),
          collectionStyle: CollectionStyle.FLOW),
  ])).toString();
}

/// Resolves names in source order and retains dialer references within a source.
List<String> _sourcePrefixes(int count, List<String>? prefixes) {
  final values = prefixes ?? List.generate(count, (i) => count == 1 ? '' : '${i + 1}-');
  if (values.length != count || values.toSet().length != count ||
      values.any((p) => p.isNotEmpty && !RegExp(r'^[1-9]\d*-$').hasMatch(p))) {
    throw const FormatException('Invalid subscription index');
  }
  return values;
}

List<String> subscriptionSources(String content, int count, {List<String>? prefixes}) {
  final tags = _sourcePrefixes(count, prefixes);
  if (count < 1) return [];
  final config = loadYaml(content) as Map;
  final manual = readManualNodeNames(content).toSet();
  final owners = readSubscriptionOwners(content);
  final batches = List.generate(count, (_) => <Map<String, dynamic>>[]);
  final resolvedOwner = <String, String>{};
  final rawNodes = <Map<String, dynamic>>[];
  final hasEmptyTag = tags.contains('');
  for (final value in config['proxies'] as List? ?? []) {
    final node = Map<String, dynamic>.from(_plainSubscriptionValue(value) as Map);
    final name = node['name'] as String;
    if (manual.contains(name)) continue;
    String? ownerPrefix;
    if (owners != null) {
      final candidate = owners[name];
      if (candidate == null ||
          !tags.contains(candidate) ||
          (candidate.isNotEmpty && !name.startsWith(candidate))) {
        throw const FormatException('Unable to reliably identify subscription node ownership; re-download all subscriptions; original configuration retained');
      }
      ownerPrefix = candidate;
    } else {
      final matches = [
        for (final tag in tags)
          if (tag.isNotEmpty && name.startsWith(tag)) tag
      ];
      if (matches.length > 1 || (matches.length == 1 && hasEmptyTag)) {
        throw const FormatException('Unable to reliably identify subscription node ownership; re-download all subscriptions; original configuration retained');
      }
      if (matches.length == 1) {
        ownerPrefix = matches.single;
      } else if (hasEmptyTag) {
        ownerPrefix = '';
      } else {
        throw const FormatException('Unable to reliably identify subscription node ownership; re-download all subscriptions; original configuration retained');
      }
    }
    resolvedOwner[name] = ownerPrefix;
    rawNodes.add(node);
  }
  for (final node in rawNodes) {
    final name = node['name'] as String;
    final prefix = resolvedOwner[name]!;
    final index = tags.indexOf(prefix);
    node['name'] = name.substring(prefix.length);
    final upstream = node['dialer-proxy'];
    if (prefix.isNotEmpty &&
        upstream is String &&
        resolvedOwner[upstream] == prefix &&
        upstream.startsWith(prefix)) {
      node['dialer-proxy'] = upstream.substring(prefix.length);
    }
    batches[index].add(node);
  }
  return batches.map((nodes) => (YamlEditor('')..update([], {'proxies': nodes})).toString()).toList();
}

String mergeSubscriptionSources(List<String> sources, {List<String>? prefixes}) {
  final tags = _sourcePrefixes(sources.length, prefixes);
  if (sources.isEmpty) {
    if (prefixes != null) return 'proxies: []\n';
    throw const FormatException('Enter a subscription URL');
  }
  final batches = <List<Map<String, dynamic>>>[];
  for (var i = 0; i < sources.length; i++) {
    final source = loadYaml(sources[i]);
    final proxies = source is Map ? source['proxies'] : null;
    if (proxies is! List || proxies.isEmpty) {
      throw FormatException('Subscription ${i + 1} has no embedded proxies');
    }
    final batch = <Map<String, dynamic>>[];
    for (final node in proxies) {
      if (node is! Map ||
          node['name'] is! String ||
          (node['name'] as String).trim().isEmpty ||
          node['type'] is! String) {
        throw FormatException('Subscription ${i + 1} has a node without a name or type');
      }
      batch
          .add(Map<String, dynamic>.from(_plainSubscriptionValue(node) as Map));
    }
    if (batch.map((node) => node['name']).toSet().length != batch.length) {
      throw FormatException('Subscription ${i + 1} has duplicate node names');
    }
    batches.add(batch);
  }
  final merged = <Map<String, dynamic>>[];
  final owners = <String, String>{};
  for (var i = 0; i < batches.length; i++) {
    final renamed = {
      for (final node in batches[i])
        node['name'] as String: '${tags[i]}${node['name']}'
    };
    for (final node in batches[i]) {
      final finalName = renamed[node['name']]!;
      if (owners.containsKey(finalName)) {
        throw FormatException('Duplicate subscription node name: $finalName');
      }
      owners[finalName] = tags[i];
      node['name'] = finalName;
      final upstream = node['dialer-proxy'];
      if (renamed.containsKey(upstream)) {
        node['dialer-proxy'] = renamed[upstream];
      } else if (upstream != null &&
          !['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE'].contains(upstream)) {
        // Subscription groups/providers are intentionally not imported. Keep
        // node-to-node dialers, but discard references to external policies.
        node.remove('dialer-proxy');
      }
    }
    merged.addAll(batches[i]);
  }
  return writeSubscriptionOwners(
      (YamlEditor('')..update([], {'proxies': merged})).toString(), owners);
}

/// Refreshes nodes while retaining user routing and proxy groups.
String buildSubscriptionConfig(String template, String subscription,
    {String? previousConfig, bool allowEmpty = false}) {
  final source = loadYaml(subscription);
  final downloaded = source is YamlMap ? source['proxies'] : null;
  if (downloaded is! YamlList || (downloaded.isEmpty && !allowEmpty)) {
    throw const FormatException(
      'Subscription has no embedded proxies; use a Mihomo subscription containing nodes',
    );
  }
  final incomingOwners = readSubscriptionOwners(subscription);
  final manualNames = previousConfig == null
      ? <String>{}
      : readManualNodeNames(previousConfig).toSet();
  final nodes = mergeManualNodes(downloaded, previousConfig);
  final names = <String>[];
  for (final node in nodes) {
    if (node is! YamlMap ||
        node['name'] is! String ||
        (node['name'] as String).trim().isEmpty ||
        node['type'] is! String) {
      throw const FormatException('Subscription node is missing a name or type');
    }
    names.add(node['name'] as String);
  }
  if (names.toSet().length != names.length) {
    throw const FormatException('Duplicate subscription node name');
  }
  if (previousConfig != null) {
    final previous = loadYaml(previousConfig) as YamlMap;
    final missing = {
      for (final node in previous['proxies'] as List? ?? [])
        node['name'] as String
    }..removeAll(names);
    final subRules = previous['sub-rules'] as Map? ?? {};
    for (final rule in [
      ...List<String>.from(previous['rules'] as List? ?? []),
      for (final rules in subRules.values) ...List<String>.from(rules as List)
    ]) {
      final target = rulePolicy(rule);
      if (missing.contains(target)) {
        throw FormatException('Node $target was removed from the subscription but is still referenced by rules; update the rules first; original configuration retained');
      }
    }
  }
  final configContent = previousConfig ?? template;
  final config = loadYaml(configContent) as YamlMap;
  final groups = config['proxy-groups'] as List? ?? [];
  final reserved = <String>{
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'GLOBAL',
    for (final group in groups) group['name'] as String,
  };
  if (names.any(reserved.contains)) {
    throw const FormatException('Subscription node name conflicts with a default policy');
  }
  final editor = YamlEditor(configContent);
  if (previousConfig == null && config.containsKey('proxy-providers')) editor.remove(['proxy-providers']);
  editor.update(['proxies'], nodes);
  final filters = readSubscriptionFilters(configContent);
  for (var i = 0; i < groups.length; i++) {
    final group = groups[i] as YamlMap;
    if (previousConfig == null) {
      for (final key in ['use', 'include-all', 'include-all-proxies', 'include-all-providers', 'filter', 'empty-fallback']) {
        if (group.containsKey(key)) editor.remove(['proxy-groups', i, key]);
      }
    }
    final hasDynamic = previousConfig != null && hasDynamicGroupSource(group);
    final hasFallback = previousConfig != null && hasEmptyFallback(group);
    final selected = (group['proxies'] as List? ?? [])
        .where((name) => names.contains(name) || reserved.contains(name))
        .toList();
    if (group.containsKey('proxies') || selected.isNotEmpty || !hasDynamic) {
      editor.update(['proxy-groups', i, 'proxies'],
          selected.isEmpty && !hasDynamic && !filters.containsKey(group['name'])
              ? [hasFallback ? (group['empty-fallback'] as String).trim() : 'DIRECT']
              : selected);
    }
  }
  final filtered = applySubscriptionFilters(
      editor.toString(), filters,
      allowEmpty: allowEmpty, preserveUse: previousConfig != null);
  final host = readSubscriptionHost(previousConfig ?? template);
  final result = restoreManualNodes(
      applySavedProxyChains(
          writeManualNodeNames(
              filtered, readManualNodeNames(previousConfig ?? '')),
          previousConfig ?? ''),
      previousConfig);
  final withHost = host.isEmpty || nodes.isEmpty ? result : editSubscriptionHost(result, host);
  final finalOwners = incomingOwners == null
      ? null
      : {
          for (final name in names)
            if (!manualNames.contains(name) && incomingOwners.containsKey(name))
              name: incomingOwners[name]!
        };
  return writeSubscriptionOwners(withHost, finalOwners);
}
