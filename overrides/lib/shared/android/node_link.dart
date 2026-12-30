import 'share_link.dart';
import 'mihomo_node_input.dart';
import 'proxy_chain.dart';
import 'dart:convert';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import 'subscription_filter.dart';
import 'subscription_host.dart';

const manualNodePrefix = '# Mclash manual-nodes: ';

List<String> readManualNodeNames(String content) {
  for (final line in content.split('\n')) {
    if (line.startsWith(manualNodePrefix)) {
      return List<String>.from(
          jsonDecode(line.substring(manualNodePrefix.length)) as List);
    }
  }
  return [];
}

/// Manual nodes take precedence over downloaded nodes with the same name.
List<dynamic> mergeManualNodes(List<dynamic> downloaded, String? previous) {
  if (previous == null) return downloaded;
  final names = readManualNodeNames(previous).toSet();
  final oldNodes = (loadYaml(previous) as YamlMap)['proxies'] as List? ?? [];
  final manual =
      oldNodes.where((node) => names.contains(node['name'])).toList();
  final retained = manual.map((node) => node['name']).toSet();
  return [
    ...manual,
    ...downloaded.where((node) => !retained.contains(node['name']))
  ];
}

String writeManualNodeNames(String content, List<String> names) {
  final body = content
      .split('\n')
      .where((line) => !line.startsWith(manualNodePrefix))
      .join('\n');
  return names.isEmpty ? body : '$manualNodePrefix${jsonEncode(names)}\n$body';
}

Map<String, dynamic> parseVmessLink(String link) {
  final value = link.trim().replaceAll(RegExp(r'\s'), '');
  if (!value.startsWith('vmess://') || value.length > 1024 * 1024) {
    throw const FormatException('Enter a vmess:// node URL');
  }
  Map<String, dynamic> data;
  try {
    final encoded = value.substring(8).split('#').first;
    data = Map<String, dynamic>.from(
        jsonDecode(utf8.decode(base64.decode(base64.normalize(encoded))))
            as Map);
  } catch (_) {
    throw const FormatException('Invalid VMess URL Base64 or JSON encoding');
  }
  String text(String key, [String fallback = '']) =>
      data[key]?.toString().trim() ?? fallback;
  int number(String key, {int? fallback}) {
    final raw = text(key);
    final result = raw.isEmpty ? fallback : int.tryParse(raw);
    if (result == null) throw FormatException('VMess $key must be an integer');
    return result;
  }

  final server = text('add');
  final id = text('id');
  final port = number('port');
  final alterId = number('aid', fallback: 0);
  if (server.isEmpty || id.isEmpty || port < 1 || port > 65535 || alterId < 0) {
    throw const FormatException('Invalid VMess address, user ID, port or alterId');
  }
  var network = text('net', 'tcp');
  if (network.isEmpty) network = 'tcp';
  final type = text('type', 'none');
  if (network == 'tcp' && type == 'http') network = 'http';
  if (!['tcp', 'http', 'ws', 'h2', 'grpc'].contains(network)) {
    throw FormatException('Unsupported VMess transport type: $network');
  }
  if (network == 'tcp' && type.isNotEmpty && type != 'none') {
    throw FormatException('Unsupported TCP camouflage type: $type');
  }
  final tls = text('tls');
  if (tls.isNotEmpty && tls != 'none' && tls != 'tls') {
    throw FormatException('Unsupported VMess TLS type: $tls');
  }
  final node = <String, dynamic>{
    'name': text('ps').isEmpty ? 'VMess $server:$port' : text('ps'),
    'type': 'vmess',
    'server': server,
    'port': port,
    'uuid': id,
    'alterId': alterId,
    'cipher': text('scy').isEmpty ? 'auto' : text('scy'),
    'udp': true,
    'network': network,
    'tls': tls == 'tls',
    if (text('sni').isNotEmpty) 'servername': text('sni'),
    if (text('fp').isNotEmpty) 'client-fingerprint': text('fp'),
    if (text('alpn').isNotEmpty)
      'alpn': text('alpn')
          .split(',')
          .map((s) => s.trim())
          .where((s) => s.isNotEmpty)
          .toList(),
  };
  final host = text('host');
  final path = text('path').isEmpty ? '/' : text('path');
  final hosts =
      host.split(',').map((s) => s.trim()).where((s) => s.isNotEmpty).toList();
  switch (network) {
    case 'http':
      node['http-opts'] = {
        'method': 'GET',
        'path': path.split(',').map((s) => s.trim()).toList(),
        if (hosts.isNotEmpty) 'headers': {'Host': hosts},
      };
    case 'ws':
      node['ws-opts'] = {
        'path': path,
        if (host.isNotEmpty) 'headers': {'Host': host}
      };
    case 'h2':
      node['h2-opts'] = {'path': path, if (hosts.isNotEmpty) 'host': hosts};
    case 'grpc':
      node['grpc-opts'] = {'grpc-service-name': text('path')};
  }
  return node;
}

Map<String, dynamic> parseNodeLink(String link) {
  final value = link.trim();
  if (value.startsWith('vmess://')) return parseVmessLink(value);
  return parseShareLink(value);
}

String addNodeLink(String content, String link) {
  final value = link.trim();
  final isLink = RegExp(r'^[a-zA-Z][a-zA-Z0-9+.-]*://').hasMatch(value);
  final imported = isLink ? [parseNodeLink(value)] : parseMihomoNodes(value);
  return addManualNodes(content, imported);
}

String addManualNodes(String content, List<Map<String, dynamic>> imported) {
  final hostOverride = readSubscriptionHost(content);
  if (hostOverride.isNotEmpty) {
    for (final node in imported) { setSubscriptionTransportHost(node, hostOverride); }
  }
  final config = loadYaml(content) as YamlMap;
  final nodes = config['proxies'] as List? ?? [];
  final groups = config['proxy-groups'] as List? ?? [];
  final usedNames = <String>{
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'GLOBAL',
    for (final item in nodes) item['name'] as String,
    for (final group in groups) group['name'] as String,
  };
  final renamed = <String, String>{};
  final names = <String>[];
  for (final incoming in imported) {
    final originalName = incoming['name'] as String;
    var name = originalName;
    var suffix = 2;
    while (usedNames.contains(name)) {
      name = '$originalName ($suffix)';
      suffix++;
    }
    usedNames.add(name);
    renamed[originalName] = name;
    incoming['name'] = name;
    names.add(name);
  }
  for (final incoming in imported) {
    final dialer = incoming['dialer-proxy'];
    if (renamed.containsKey(dialer)) incoming['dialer-proxy'] = renamed[dialer];
  }
  final editor = YamlEditor(content)
    ..update(['proxies'], [...imported, ...nodes]);
  var result = editor.toString();
  final filters = readSubscriptionFilters(content);
  if (filters.isNotEmpty) {
    result = applySubscriptionFilters(result, filters, preserveUse: true);
  } else if (!content
      .split('\n')
      .any((line) => line.startsWith(groupFilterPrefix))) {
    // Preserve the existing local-config behavior; subscription manual groups
    // keep their explicitly selected members.
    for (var i = 0; i < groups.length; i++) {
      final group = groups[i];
      if (group['type'] == 'select' &&
          group['proxies'] is List &&
          !readProxyChainGroups(content).containsKey(group['name'])) {
        editor.update(
            ['proxy-groups', i, 'proxies'], [...names, ...group['proxies']]);
      }
    }
    result = editor.toString();
  }

  return applySavedProxyChains(
      writeManualNodeNames(result, [...names, ...readManualNodeNames(content)]),
      content);
}

List<String> savedManualNodeNames(String content) {
  final saved = savedProxyNodeNames(content).toSet();
  return readManualNodeNames(content).where(saved.contains).toList();
}

/// Reorder manual nodes in their existing slots, keeping subscription nodes intact.
String reorderManualNodes(String content, List<String> order) {
  final names = savedManualNodeNames(content).toSet();
  if (order.length != names.length ||
      order.toSet().length != names.length ||
      !names.containsAll(order)) {
    throw const FormatException('Manual node list has changed; reopen the page');
  }
  final config = loadYaml(content) as YamlMap;
  final nodes = config['proxies'] as List? ?? [];
  final manual = {
    for (final node in nodes)
      if (names.contains(node['name'])) node['name']: node
  };
  var index = 0;
  final editor = YamlEditor(content)
    ..update([
      'proxies'
    ], [
      for (final node in nodes)
        if (names.contains(node['name'])) manual[order[index++]] else node,
    ]);
  final groups = config['proxy-groups'] as List? ?? [];
  final chainGroups = readProxyChainGroups(content);
  for (var i = 0; i < groups.length; i++) {
    if (chainGroups.containsKey(groups[i]['name'])) continue;
    final members = groups[i]['proxies'];
    if (members is! List) continue;
    final selected = order.where(members.contains).toList();
    var next = 0;
    editor.update([
      'proxy-groups',
      i,
      'proxies'
    ], [
      for (final member in members)
        if (names.contains(member)) selected[next++] else member,
    ]);
  }
  final result = writeManualNodeNames(editor.toString(), order);
  validateProxyChains(result);
  return result;
}

String restoreManualNodes(String content, String? previous) {
  if (previous == null) return content;
  final names = readManualNodeNames(previous).toSet();
  if (names.isEmpty) return content;
  final old = (loadYaml(previous) as YamlMap)['proxies'] as List? ?? [];
  final manual = {
    for (final node in old)
      if (names.contains(node['name'])) node['name']: node
  };
  final nodes = (loadYaml(content) as YamlMap)['proxies'] as List? ?? [];
  final result = (YamlEditor(content)
        ..update(['proxies'],
            [for (final node in nodes) manual[node['name']] ?? node]))
      .toString();
  validateProxyChains(result);
  return result;
}

String deleteManualNode(String content, String name) {
  if (!savedManualNodeNames(content).contains(name)) {
    throw const FormatException('Only manually added nodes can be deleted');
  }
  final config = loadYaml(content) as YamlMap;
  if ((config['proxy-groups'] as List? ?? []).any((group) => group['mclash-chain-upstream'] == name)) {
    throw const FormatException('Node is still used as an upstream proxy');
  }
  final dialerRefs = [
    for (final node in config['proxies'] as List)
      if (node['name'] != name && node['dialer-proxy'] == name)
        node['name'].toString()
  ];
  if (dialerRefs.isNotEmpty) {
    throw FormatException('Node is still referenced by node dialer-proxy: ${dialerRefs.join(', ')}');
  }
  final nodes = [
    for (final node in config['proxies'] as List)
      if (node['name'] != name) Map<dynamic, dynamic>.from(node as Map)
  ];
  final editor = YamlEditor(content)..update(['proxies'], nodes);
  final groups = config['proxy-groups'] as List? ?? [];
  for (var i = 0; i < groups.length; i++) {
    final group = groups[i];
    final members = group['proxies'];
    if (members is List && members.contains(name)) {
      final retained = members.where((node) => node != name).toList();
      final hasDynamic = group is Map && hasDynamicGroupSource(group);
      final fallback = group is Map && hasEmptyFallback(group)
          ? [(group['empty-fallback'] as String).trim()]
          : ['DIRECT'];
      editor.update(['proxy-groups', i, 'proxies'],
          retained.isEmpty && !hasDynamic ? fallback : retained);
    }
  }
  final result = removeProxyChainNode(
      writeManualNodeNames(editor.toString(),
          readManualNodeNames(content).where((node) => node != name).toList()),
      name);
  validateProxyChains(result);
  return result;
}
