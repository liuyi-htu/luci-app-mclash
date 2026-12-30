import 'dart:convert';
import 'access.dart';
import '../lib/shared/android/config_management.dart' show isMatchRule, isSubRule, rulePolicy;
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';

const networkPrefix = '# Mclash OpenWrt capture: ';

String canonicalControllerMarker(String content, {bool force = false}) {
  const marker = '# Mclash OpenWrt controller: true';
  var seen = false;
  final lines = content.split('\n').where((line) {
    if (line.trim() != marker) return true;
    if (seen) return false;
    seen = true;
    return true;
  }).toList();
  return force && !seen ? '$marker\n${lines.join('\n')}' : lines.join('\n');
}

Map<String, dynamic> networkOptions(String content) {
  for (final line in content.split('\n')) {
    if (line.startsWith(networkPrefix)) return checkedNetwork(jsonDecode(line.substring(networkPrefix.length)) as Map);
  }
  return checkedNetwork({'mode': 'none', 'interfaces': ['br-lan']});
}

int? ipv4Number(String value) {
  final parts = value.split('.');
  if (parts.length != 4 || parts.any((p) => !RegExp(r'^(0|[1-9][0-9]{0,2})$').hasMatch(p) || int.parse(p) > 255)) return null;
  return parts.fold<int>(0, (n, p) => n * 256 + int.parse(p));
}

bool validIpv6(String value) {
  if (!RegExp(r'^[0-9a-fA-F:]+$').hasMatch(value)) return false;
  final sides = value.split('::');
  if (sides.length > 2) return false;
  final parts = sides.expand((s) => s.isEmpty ? <String>[] : s.split(':')).toList();
  if (parts.any((p) => !RegExp(r'^[0-9a-fA-F]{1,4}$').hasMatch(p))) return false;
  return sides.length == 2 ? parts.length < 8 : parts.length == 8;
}

List<String> checkedAccess(Object? value) {
  final entries = List<String>.from(value as List? ?? []);
  if (entries.length > 64) throw const FormatException('Access control supports at most 64 entries');
  final result = <String>[];
  for (final entry in entries) {
    final text = entry.trim().toLowerCase();
    final range = text.split('-');
    var valid = false;
    if (range.length == 2) {
      final start = ipv4Number(range[0]), end = ipv4Number(range[1]);
      valid = start != null && end != null && start <= end;
    } else if (range.length == 1) {
      final parts = text.split('/');
      final v4 = ipv4Number(parts[0]) != null;
      final ip = v4 || validIpv6(parts[0]);
      final prefix = parts.length == 2 ? int.tryParse(parts[1]) : null;
      valid = ip && (parts.length == 1 || (parts.length == 2 && RegExp(r'^[0-9]{1,3}$').hasMatch(parts[1]) && prefix != null && prefix >= 0 && prefix <= (v4 ? 32 : 128)));
    }
    if (!valid) throw const FormatException('Invalid access control; enter an IP, CIDR subnet, or IPv4 start-end range');
    if (!result.contains(text)) result.add(text);
  }
  return result;
}

Map<String, dynamic> checkedNetwork(Map args) {
  final mode = args['mode'] ?? 'none';
  final stack = args['stack'] ?? 'mixed';
  final interfaces = List<String>.from(args['interfaces'] ?? ['br-lan']);
  if (!['none', 'tun', 'tproxy'].contains(mode)) throw const FormatException('Invalid capture mode');
  if (!['system', 'gvisor', 'mixed', 'mips'].contains(stack)) throw const FormatException('Invalid TUN stack');
  if (interfaces.isEmpty || interfaces.length > 16 || interfaces.toSet().length != interfaces.length || interfaces.any((name) => !RegExp(r'^[A-Za-z0-9_.-]{1,15}$').hasMatch(name) || ['lo', 'Mclash'].contains(name))) {
    throw const FormatException('Enter a valid LAN interface name; lo and Mclash cannot be selected');
  }
  for (final key in ['lan', 'router', 'ipv6']) {
    if (args[key] != null && args[key] is! bool) throw const FormatException('Toggles must be boolean');
  }
  final access = checkedAccess(args['access']);
  final policies = <String, String>{};
  if (args['accessPolicies'] != null) {
    if (args['accessPolicies'] is! Map) throw const FormatException('Invalid access-control policies');
    for (final entry in (args['accessPolicies'] as Map).entries) {
      if (entry.key is! String || entry.value is! String) throw const FormatException('Invalid access-control policies');
      final source = checkedAccess([entry.key]).single;
      final target = entry.value as String;
      if (!access.contains(source) || target.isEmpty || target.length > 200 || RegExp(r'[,\r\n]').hasMatch(target)) {
        throw const FormatException('Invalid access-control policy; select a source and a valid node');
      }
      policies[source] = target;
    }
  }
  final subRules = <String,List<String>>{};
  if (args['accessSubRules'] != null) {
    if (args['accessSubRules'] is! Map) throw const FormatException('Invalid source rules');
    for (final entry in (args['accessSubRules'] as Map).entries) {
      final source = checkedAccess([entry.key]).single;
      if (!access.contains(source) || policies.containsKey(source) || entry.value is! List) throw const FormatException('Invalid source rules');
      final rules = List<String>.from(entry.value);
      if (rules.isEmpty || rules.length > 256 || rules.any((r)=>r.trim().isEmpty || RegExp(r'[\r\n]').hasMatch(r))) throw const FormatException('Enter one source rule per line');
      if (rules.where((r) => isMatchRule(r)).length != 1 || !isMatchRule(rules.last)) throw const FormatException('Source rules must end with one MATCH rule');
      subRules[source] = rules;
    }
  }
  final rawDelay = args['bootDelay'];
  int? bootDelay;
  if (rawDelay != null && rawDelay != 0) {
    if (rawDelay is! int || rawDelay < 1 || rawDelay > 3600) {
      throw const FormatException('Boot delay must be an integer between 1 and 3600 seconds');
    }
    bootDelay = rawDelay;
  }
  return {'mode': mode, 'interfaces': interfaces, 'lan': args['lan'] ?? true, 'access': access, if (policies.isNotEmpty) 'accessPolicies': policies, if (subRules.isNotEmpty) 'accessSubRules':subRules, 'router': args['router'] ?? true, 'ipv6': args['ipv6'] ?? false, 'stack': stack, if (bootDelay != null) 'bootDelay': bootDelay};
}

String applyNetwork(String content, Map args) {
  final opts = checkedNetwork(args);
  final mode = opts['mode'];
  final active = mode != 'none';
  final editor = YamlEditor(content.split('\n').where((line) => !line.startsWith(networkPrefix) && !line.startsWith(accessRulesPrefix) && !line.startsWith(accessSubRulesPrefix)).join('\n'));
  final parsed = loadYaml(content);
  if (parsed is! Map) throw const FormatException('Configuration must be a YAML mapping');
  final policies = opts['accessPolicies'] as Map? ?? {};
  final sourceRules = opts['accessSubRules'] as Map? ?? {};
  final subRules = jsonDecode(jsonEncode(parsed['sub-rules'] ?? {})) as Map;
  for (final line in content.split('\n')) {
    if (line.startsWith(accessSubRulesPrefix)) {
      for (final name in jsonDecode(line.substring(accessSubRulesPrefix.length)) as List) { subRules.remove(name); }
    }
  }
  final managedSubRules = <String>[];
  final sourceNames = <String,String>{};
  final targets = {'DIRECT','REJECT','REJECT-DROP','PASS','COMPATIBLE','GLOBAL',
    for (final node in parsed['proxies'] as List? ?? []) node['name'],
    for (final group in parsed['proxy-groups'] as List? ?? []) group['name']};
  for (final entry in sourceRules.entries) {
    for (final rule in entry.value as List) {
      final target = rulePolicy(rule as String);
      if (isSubRule(rule) || target == null) throw const FormatException('Invalid source rule');
      if (!targets.contains(target)) throw const FormatException('Source rule target does not exist');
    }
    if (active) {
      var name = 'mclash-source-${sourceNames.length + 1}';
      while (subRules.containsKey(name)) { name += '-'; }
      subRules[name] = entry.value;
      sourceNames[entry.key as String] = name;
      managedSubRules.add(name);
    }
  }
  if (subRules.isNotEmpty || parsed.containsKey('sub-rules')) editor.update(['sub-rules'],subRules);
  final nodes = {for (final node in parsed['proxies'] as List? ?? []) if (node is Map) node['name']};
  for (final target in policies.values) {
    if (!nodes.contains(target)) throw const FormatException('Access-control node no longer exists; choose another node or Default');
  }
  final managedRules = <String>[
    if (active)
      for (final source in opts['access'] as List<String>)
        if (sourceNames.containsKey(source))
          for (final cidr in accessCidrs(source)) 'SUB-RULE,(SRC-IP-CIDR,$cidr),${sourceNames[source]}'
        else if (policies.containsKey(source))
          for (final cidr in accessCidrs(source)) 'SRC-IP-CIDR,$cidr,${policies[source]}',
  ];
  final userRules = accessUserRules(content);
  final oldManaged = content.split('\n').any((line) => line.startsWith(accessRulesPrefix));
  if (managedRules.isNotEmpty || oldManaged) editor.update(['rules'], wrapAsYamlNode([...managedRules, ...userRules], collectionStyle: CollectionStyle.BLOCK, scalarStyle: ScalarStyle.SINGLE_QUOTED));
  if (managedRules.isNotEmpty) editor.update(['mode'], 'rule');
  final tun = <String, dynamic>{'enable': mode == 'tun'};
  if (mode == 'tun') {
    tun.addAll({'device': 'Mclash', 'stack': opts['stack'], 'auto-route': false, 'auto-redirect': false,
      'auto-detect-interface': true, 'mtu': 1500, 'dns-hijack': ['any:53', 'tcp://any:53']});
    if (opts['ipv6'] == true) tun['inet6-address'] = ['fdfe:dcba:9876::1/126'];
  }
  editor.update(['tun'], tun);
  editor.update(['tproxy-port'], mode == 'tproxy' ? 7893 : 0);
  if (editor.parseAt([]).value is Map && (editor.parseAt([]).value as Map).containsKey('routing-mark')) editor.remove(['routing-mark']);
  if (active) editor.update(['routing-mark'], 359); // 0x167: core egress bypass
  if (active) {
    editor.update(['allow-lan'], true);
    editor.update(['bind-address'], '*');
    editor.update(['ipv6'], opts['ipv6']);
    final oldDns = parsed['dns'];
    if (oldDns is! Map) editor.update(['dns'], <String, dynamic>{});
    editor.update(['dns', 'enable'], true);
    editor.update(['dns', 'listen'], opts['ipv6'] == true ? '[::]:1053' : '0.0.0.0:1053');
    editor.update(['dns', 'ipv6'], opts['ipv6']);
    if (oldDns is! Map || !oldDns.containsKey('default-nameserver')) {
      editor.update(['dns', 'default-nameserver'], ['223.5.5.5', '1.1.1.1']);
    }
    if (oldDns is! Map || !oldDns.containsKey('nameserver')) {
      editor.update(['dns', 'nameserver'], ['https://dns.alidns.com/dns-query', 'https://cloudflare-dns.com/dns-query']);
    }
    final controller = '${parsed['external-controller'] ?? '0.0.0.0:9097'}';
    final portMatch = RegExp(r':([0-9]+)$').firstMatch(controller);
    final port = int.tryParse(portMatch?.group(1) ?? '') ?? 9097;
    if (port < 1 || port > 65535) throw const FormatException('Invalid controller port');
    final bind = portMatch == null ? '0.0.0.0' : controller.substring(0, portMatch.start);
    editor.update(['external-controller'], '$bind:$port');
    // Per-node routing marks defeat the core egress bypass and can create loops.
    final proxies = parsed['proxies'];
    if (proxies is List) {
      for (var i = 0; i < proxies.length; i++) {
        if (proxies[i] is Map && (proxies[i] as Map).containsKey('routing-mark')) editor.remove(['proxies', i, 'routing-mark']);
      }
    }
    final providers = parsed['proxy-providers'];
    if (providers is Map) {
      for (final entry in providers.entries) {
        if (entry.value is! Map) continue;
        final original = (entry.value as Map)['override'];
        final override = original is Map
            ? <String, dynamic>{for (final e in original.entries) '${e.key}': e.value}
            : <String, dynamic>{};
        override['routing-mark'] = 359;
        editor.update(['proxy-providers', entry.key, 'override'], override);
      }
    }
  }
  final metadata = jsonEncode(opts);
  if (metadata.length > 32768 || utf8.encode(metadata).length > 32768) throw const FormatException('Capture settings are too large');
  return canonicalControllerMarker('$networkPrefix$metadata\n${managedRules.isEmpty ? '' : '$accessRulesPrefix${jsonEncode(managedRules)}\n'}${managedSubRules.isEmpty ? '' : '$accessSubRulesPrefix${jsonEncode(managedSubRules)}\n'}$editor');
}

String applyController(String content, Map args) {
 final address = '${args['address'] ?? '0.0.0.0'}'.trim();
 final port = int.tryParse('${args['port']}');
 final ipv4 = address.split('.');
 final valid4 = ipv4.length == 4 && ipv4.every((part) => RegExp(r'^[0-9]{1,3}$').hasMatch(part) && int.parse(part) <= 255);
 final valid6 = address.contains(':') && RegExp(r'^[0-9a-fA-F:]{2,39}$').hasMatch(address);
 if (!valid4 && !valid6 && address != 'localhost') throw const FormatException('Enter a valid IP listen address');
 if (port == null || port < 1 || port > 65535) throw const FormatException('Controller port must be between 1 and 65535');
 final editor = YamlEditor(content.split('\n').where((line) => line.trim() != '# Mclash OpenWrt controller: true').join('\n'));
 editor.update(['external-controller'], '${valid6 ? '[$address]' : address}:$port');
 return '# Mclash OpenWrt controller: true\n$editor';
}
