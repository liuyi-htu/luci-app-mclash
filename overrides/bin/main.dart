import 'dart:convert';
import 'network.dart';
import 'access.dart';
import 'rule_state.dart';
import 'group_chain_bridge.dart';
import '../lib/shared/policy_references.dart';
import 'node_domains.dart';
import 'legacy.dart';
import 'dart:js_interop';
import 'package:yaml/yaml.dart';
import 'package:yaml_edit/yaml_edit.dart';
import '../lib/shared/android/node_link.dart';
import '../lib/shared/android/mihomo_node_input.dart';
import '../lib/shared/android/manual_node_edit.dart';
import '../lib/shared/android/manual_node_fields.dart';
import '../lib/shared/android/proxy_chain.dart';
import '../lib/shared/android/config_management.dart';
import '../lib/shared/android/rule_provider_management.dart';
import '../lib/shared/android/subscription_filter.dart';
import '../lib/shared/android/subscription_host.dart';
import 'subscription_config.dart';

@JS('mclashOverrideCall')
external set exportedCall(JSFunction value);

Object? plain(Object? value, [int depth = 0]) {
  if (depth > 64) throw const FormatException('Configuration nesting is too deep');
  if (value is Map) {
    return {for (final entry in value.entries) '${entry.key}': plain(entry.value, depth + 1)};
  }
  if (value is List) return value.map((item) => plain(item, depth + 1)).toList();
  return value;
}

String normalize(String content) {
  final comments = content.split('\n').where((line) => line.startsWith('# Mclash ')).join('\n');
  final editor = YamlEditor('')..update([], plain(loadYaml(content)));
  return '${comments.isEmpty ? '' : '$comments\n'}$editor';
}


String applyManagedNetwork(String content, Map args) {
  var result = applyNetwork(content,args);
  final recipes = (checkedNetwork(args)['accessSubRules'] as Map? ?? {});
  if (recipes.isEmpty) return result;
  final needed = <String>{
    for (final rules in recipes.values)
      ...ruleSetNamesInRules((rules as List).whereType<String>())
  };
  final all = allRuleProviders(result);
  final parsed = loadYaml(result) as Map;
  final active = plain(parsed['rule-providers'] ?? {}) as Map;
  final state = readRuleState(result);
  var changed = false;
  for (final name in needed) {
    if (!all.containsKey(name)) throw FormatException('Missing rule provider: $name');
    if (!active.containsKey(name)) {
      active[name] = Map.from(all[name] as Map)..remove('mclash-disabled');
      (state['providers'] as Map).remove(name);
      changed = true;
    }
  }
  if (changed) result = storeRuleState((YamlEditor(result)..update(['rule-providers'],active)).toString(),state);
  return result;
}


Set<String> managedSubRuleNames(String content) {
  final managed = <String>{};
  for (final line in content.split('\n')) {
    if (line.startsWith(accessSubRulesPrefix)) {
      managed.addAll(List<String>.from(jsonDecode(line.substring(accessSubRulesPrefix.length))));
    }
  }
  return managed;
}

List<Map<String,String>> groupDependencies(String content, String name) {
  final config=loadYaml(content) as Map;
  final refs=policyReferences(config,name);
  final state=readRuleState(content);
  if ((state['rules'] as List).any((e) => rulePolicy(e['text'] as String) == name)) refs.add({'kind':'Rules'});
  final recipes=networkOptions(content)['accessSubRules'] as Map? ?? {};
  final managed = managedSubRuleNames(content);
  for(final entry in recipes.entries) {
    if((entry.value as List).any((r) => rulePolicy(r as String) == name)) refs.add({'kind':'Source rules','name':entry.key.toString()});
  }
  for(final entry in (config['sub-rules'] as Map? ?? {}).entries) {
    if (managed.contains(entry.key)) continue;
    if((entry.value as List).any((r) => rulePolicy(r as String) == name)) refs.add({'kind':'Sub-rules','name':entry.key.toString()});
  }
  for(final entry in (state['providers'] as Map).entries) {
    if(entry.value is Map && entry.value['proxy']==name) refs.add({'kind':'Rule provider','name':entry.key.toString()});
  }
  return refs;
}

const _zhDomestic = '\ud83d\ude80 \u56fd\u5185';
const _zhForeign = '\ud83c\udf0d \u56fd\u5916';
const _enDomestic = '\ud83d\ude80 Domestic';
const _enForeign = '\ud83c\udf0d Foreign';

String _convertBuiltInGroupName(String value) => value == _zhDomestic
    ? _enDomestic
    : value == _zhForeign
        ? _enForeign
        : value;

String _convertBuiltInRuleTarget(String rule) {
  final target = rulePolicy(rule);
  if (target == _zhDomestic) return replaceRulePolicy(rule, _zhDomestic, _enDomestic);
  if (target == _zhForeign) return replaceRulePolicy(rule, _zhForeign, _enForeign);
  return rule;
}

String _normalizeBuiltInGroups(String content) {
  if (!content.contains(_zhDomestic) && !content.contains(_zhForeign)) return content;
  final lines = content.split('\n');
  const keyMetaPrefixes = [
    groupFilterPrefix,
    groupIpFilterPrefix,
    groupDirectPrefix,
    groupRejectPrefix,
  ];
  final updatedLines = <String>[];
  for (final line in lines) {
    var replaced = line;
    for (final prefix in keyMetaPrefixes) {
      if (line.startsWith(prefix)) {
        try {
          final decoded = jsonDecode(line.substring(prefix.length));
          if (decoded is Map) {
            replaced = '$prefix${jsonEncode({
              for (final entry in decoded.entries)
                _convertBuiltInGroupName(entry.key.toString()): entry.value,
            })}';
          }
        } catch (_) {}
        break;
      }
    }
    if (line.startsWith(statePrefix)) {
      try {
        final decoded = jsonDecode(line.substring(statePrefix.length));
        if (decoded is Map) {
          if (decoded['rules'] is List) {
            for (final entry in decoded['rules'] as List) {
              if (entry is Map && entry['text'] is String) {
                entry['text'] = _convertBuiltInRuleTarget(entry['text'] as String);
              }
            }
          }
          if (decoded['providers'] is Map) {
            for (final value in (decoded['providers'] as Map).values) {
              if (value is Map && value['proxy'] is String) {
                value['proxy'] = _convertBuiltInGroupName(value['proxy'] as String);
              }
            }
          }
          replaced = '$statePrefix${jsonEncode(decoded)}';
        }
      } catch (_) {}
    } else if (line.startsWith(networkPrefix)) {
      try {
        final decoded = jsonDecode(line.substring(networkPrefix.length));
        if (decoded is Map && decoded['accessSubRules'] is Map) {
          final nextSubRules = <String, dynamic>{};
          for (final entry in (decoded['accessSubRules'] as Map).entries) {
            nextSubRules[entry.key.toString()] = entry.value is List
                ? [
                    for (final r in entry.value as List)
                      r is String ? _convertBuiltInRuleTarget(r) : r
                  ]
                : entry.value;
          }
          decoded['accessSubRules'] = nextSubRules;
          replaced = '$networkPrefix${jsonEncode(decoded)}';
        }
      } catch (_) {}
    }
    updatedLines.add(replaced);
  }
  var result = updatedLines.join('\n');
  dynamic parsed;
  try {
    parsed = loadYaml(result);
  } catch (_) {
    return result;
  }
  if (parsed is! Map) return result;
  final editor = YamlEditor(result);
  var changed = false;
  void setString(List<Object> path, String next) {
    editor.update(path, wrapAsYamlNode(next, scalarStyle: ScalarStyle.SINGLE_QUOTED));
    changed = true;
  }
  final groups = parsed['proxy-groups'];
  if (groups is List) {
    for (var i = 0; i < groups.length; i++) {
      final group = groups[i];
      if (group is! Map) continue;
      if (group['name'] is String) {
        final next = _convertBuiltInGroupName(group['name'] as String);
        if (next != group['name']) setString(['proxy-groups', i, 'name'], next);
      }
      if (group['proxies'] is List) {
        final members = group['proxies'] as List;
        for (var j = 0; j < members.length; j++) {
          if (members[j] is String) {
            final next = _convertBuiltInGroupName(members[j] as String);
            if (next != members[j]) setString(['proxy-groups', i, 'proxies', j], next);
          }
        }
      }
      for (final key in const ['dialer-proxy', 'mclash-chain-upstream', 'empty-fallback', 'default-selected']) {
        if (group[key] is String) {
          final next = _convertBuiltInGroupName(group[key] as String);
          if (next != group[key]) setString(['proxy-groups', i, key], next);
        }
      }
    }
  }
  final proxies = parsed['proxies'];
  if (proxies is List) {
    for (var i = 0; i < proxies.length; i++) {
      final node = proxies[i];
      if (node is Map && node['dialer-proxy'] is String) {
        final next = _convertBuiltInGroupName(node['dialer-proxy'] as String);
        if (next != node['dialer-proxy']) setString(['proxies', i, 'dialer-proxy'], next);
      }
    }
  }
  final listeners = parsed['listeners'];
  if (listeners is List) {
    for (var i = 0; i < listeners.length; i++) {
      final item = listeners[i];
      if (item is Map && item['proxy'] is String) {
        final next = _convertBuiltInGroupName(item['proxy'] as String);
        if (next != item['proxy']) setString(['listeners', i, 'proxy'], next);
      }
    }
  }
  for (final section in const ['proxy-providers', 'rule-providers']) {
    final map = parsed[section];
    if (map is! Map) continue;
    for (final entry in map.entries) {
      final item = entry.value;
      if (item is! Map) continue;
      if (item['proxy'] is String) {
        final next = _convertBuiltInGroupName(item['proxy'] as String);
        if (next != item['proxy']) setString([section, entry.key.toString(), 'proxy'], next);
      }
      if (item['override'] is Map && item['override']['dialer-proxy'] is String) {
        final next = _convertBuiltInGroupName(item['override']['dialer-proxy'] as String);
        if (next != item['override']['dialer-proxy']) setString([section, entry.key.toString(), 'override', 'dialer-proxy'], next);
      }
      if (section == 'proxy-providers' && item['payload'] is List) {
        final payload = item['payload'] as List;
        for (var i = 0; i < payload.length; i++) {
          final node = payload[i];
          if (node is Map && node['dialer-proxy'] is String) {
            final next = _convertBuiltInGroupName(node['dialer-proxy'] as String);
            if (next != node['dialer-proxy']) setString([section, entry.key.toString(), 'payload', i, 'dialer-proxy'], next);
          }
        }
      }
    }
  }
  void convertRules(List<Object> path, Object? rules) {
    if (rules is! List) return;
    for (var i = 0; i < rules.length; i++) {
      final rule = rules[i];
      if (rule is! String) continue;
      final next = _convertBuiltInRuleTarget(rule);
      if (next != rule) setString([...path, i], next);
    }
  }
  convertRules(['rules'], parsed['rules']);
  final subRules = parsed['sub-rules'];
  if (subRules is Map) {
    for (final entry in subRules.entries) {
      convertRules(['sub-rules', entry.key.toString()], entry.value);
    }
  }
  void convertDns(Object? value, List<Object> path) {
    if (value is Map) {
      for (final entry in value.entries) {
        convertDns(entry.value, [...path, entry.key.toString()]);
      }
    } else if (value is List) {
      for (var i = 0; i < value.length; i++) {
        convertDns(value[i], [...path, i]);
      }
    } else if (value is String) {
      final hash = value.indexOf('#');
      if (hash < 0) return;
      final suffix = value.substring(hash + 1);
      final amp = suffix.indexOf('&');
      final rawTarget = amp < 0 ? suffix : suffix.substring(0, amp);
      String decodedTarget;
      try {
        decodedTarget = Uri.decodeComponent(rawTarget);
      } catch (_) {
        decodedTarget = rawTarget;
      }
      final next = _convertBuiltInGroupName(decodedTarget);
      if (next != decodedTarget) {
        final replacement = rawTarget == decodedTarget ? next : Uri.encodeComponent(next);
        setString(path, value.substring(0, hash + 1) + replacement + (amp < 0 ? '' : suffix.substring(amp)));
      }
    }
  }
  convertDns(parsed['dns'], ['dns']);
  return changed ? editor.toString() : result;
}

dynamic _normalizeArgBuiltInGroups(dynamic value, {String? key}) {
  if (value is String) {
    if (key == 'oldName' || key == 'name' || key == 'proxies' || key == 'proxy' ||
        key == 'dialer-proxy' || key == 'mclash-chain-upstream' ||
        key == 'empty-fallback' || key == 'default-selected') {
      return _convertBuiltInGroupName(value);
    }
    return value;
  }
  if (value is List) {
    return [for (final item in value) _normalizeArgBuiltInGroups(item, key: key)];
  }
  if (value is Map) {
    final convertKeys = key == 'filters' || key == 'ipFilters' || key == 'direct' || key == 'reject';
    return {
      for (final entry in value.entries)
        (convertKeys && entry.key is String
            ? _convertBuiltInGroupName(entry.key as String)
            : entry.key): _normalizeArgBuiltInGroups(
          entry.value,
          key: entry.key is String ? entry.key as String : null,
        ),
    };
  }
  return value;
}

String handle(String action, String content, String payload, {bool normalized = false}) {
  try {
    content = _normalizeBuiltInGroups(migrateLegacyConfig(content));
    if (action != 'formatNodes') content = restoreGroupChainSource(content);
    final rawArgs = jsonDecode(migrateLegacyConfig(payload)) as Map<String, dynamic>;
    final args = switch (action) {
      'group' => {
          ...rawArgs,
          if (rawArgs['oldName'] is String)
            'oldName': _convertBuiltInGroupName(rawArgs['oldName'] as String),
          if (rawArgs['group'] is Map)
            'group': _normalizeArgBuiltInGroups(rawArgs['group']),
        },
      'deleteGroup' => {
          ...rawArgs,
          if (rawArgs['name'] is String)
            'name': _convertBuiltInGroupName(rawArgs['name'] as String),
        },
      'groupReferences' => {
          ...rawArgs,
          if (rawArgs['name'] is String)
            'name': _convertBuiltInGroupName(rawArgs['name'] as String),
        },
      'reorderGroups' => {
          ...rawArgs,
          if (rawArgs['names'] is List)
            'names': [
              for (final item in rawArgs['names'] as List)
                item is String ? _convertBuiltInGroupName(item) : item
            ],
        },
      'rules' => {
          ...rawArgs,
          if (rawArgs['rules'] is List)
            'rules': [
              for (final item in rawArgs['rules'] as List)
                item is String ? _convertBuiltInRuleTarget(item) : item
            ],
        },
      'ruleEntries' => {
          ...rawArgs,
          if (rawArgs['entries'] is List)
            'entries': [
              for (final item in rawArgs['entries'] as List)
                item is Map && item['text'] is String
                    ? {...item, 'text': _convertBuiltInRuleTarget(item['text'] as String)}
                    : item
            ],
        },
      'provider' => {
          ...rawArgs,
          if (rawArgs['provider'] is Map)
            'provider': {
              ...rawArgs['provider'] as Map,
              if ((rawArgs['provider'] as Map)['proxy'] is String)
                'proxy': _convertBuiltInGroupName((rawArgs['provider'] as Map)['proxy'] as String),
            },
        },
      'saveNode' => {
          ...rawArgs,
          if (rawArgs['node'] is Map)
            'node': {
              ...rawArgs['node'] as Map,
              if ((rawArgs['node'] as Map)['name'] is String)
                'name': _convertBuiltInGroupName((rawArgs['node'] as Map)['name'] as String),
              if ((rawArgs['node'] as Map)['dialer-proxy'] is String)
                'dialer-proxy': _convertBuiltInGroupName((rawArgs['node'] as Map)['dialer-proxy'] as String),
            },
          if (rawArgs['original'] is Map)
            'original': {
              ...rawArgs['original'] as Map,
              if ((rawArgs['original'] as Map)['name'] is String)
                'name': _convertBuiltInGroupName((rawArgs['original'] as Map)['name'] as String),
              if ((rawArgs['original'] as Map)['dialer-proxy'] is String)
                'dialer-proxy': _convertBuiltInGroupName((rawArgs['original'] as Map)['dialer-proxy'] as String),
            },
        },
      'network' => {
          ...rawArgs,
          if (rawArgs['accessSubRules'] is Map)
            'accessSubRules': {
              for (final entry in (rawArgs['accessSubRules'] as Map).entries)
                entry.key: entry.value is List
                    ? [
                        for (final r in entry.value as List)
                          r is String ? _convertBuiltInRuleTarget(r) : r
                      ]
                    : entry.value,
            },
        },
      _ => rawArgs,
    };
    if (args['template'] is String) args['template'] = _normalizeBuiltInGroups(migrateLegacyConfig(args['template'] as String));
    Object? result;
    switch (action) {
      case 'nodeDomains':
        result = nodeDomains(content);
      case 'resolveNodes':
        result = resolveNodeDomains(content, args['addresses'] as Map,
            fakeIpRanges: List<String>.from(args['fakeIpRanges'] ?? []));
      case 'nodeSource':
        final config = loadYaml(content) as Map;
        result = (YamlEditor('')..update([], {'proxies': plain(config['proxies'] ?? [])})).toString();
      case 'subscriptionChanges':
        Map<String,dynamic> nodes(String text) {
          final root = loadYaml(restoreGroupChainSource(text));
          return {for (final node in root is Map ? (root['proxies'] as List? ?? []) : []) if (node is Map && node['name'] is String) node['name'] as String:plain(node)};
        }
        Object? canonical(Object? value) {
          if (value is Map) {
            final keys = value.keys.cast<String>().toList()..sort();
            return {for (final key in keys) key:canonical(value[key])};
          }
          if (value is List) return value.map(canonical).toList();
          return value;
        }
        final before = nodes(content), after = nodes(args['after'] as String);
        result = {'added':[for (final name in after.keys) if (!before.containsKey(name)) name],
          'changed':[for (final name in after.keys) if (before.containsKey(name) && jsonEncode(canonical(before[name])) != jsonEncode(canonical(after[name]))) name],
          'deleted':[for (final name in before.keys) if (!after.containsKey(name)) name]};
      case 'subscriptionProxy':
        final config = loadYaml(content) as Map;
        int? port(String key) {
          final n = int.tryParse('${config[key]}');
          return n != null && n > 0 && n <= 65535 ? n : null;
        }
        final socks = port('mixed-port') ?? port('socks-port'), http = port('port');
        if (socks == null && http == null) throw const FormatException('Runtime configuration has no local proxy port');
        var bind = '${config['bind-address'] ?? ''}'.trim();
        if (bind.startsWith('[') && bind.endsWith(']')) {
          bind = bind.substring(1, bind.length - 1);
        }
        if (bind.isEmpty || bind == '*' || bind == '0.0.0.0' || bind == '::' || bind == 'localhost') {
          bind = '127.0.0.1';
        }
        if (!RegExp(r'^[0-9A-Fa-f:.]+$').hasMatch(bind)) {
          throw const FormatException('Invalid runtime proxy bind address');
        }
        final host = bind.contains(':') ? '[$bind]' : bind;
        final authentication = config['authentication'] as List? ?? [];
        result = {'proxy': '${socks == null ? 'http' : 'socks5h'}://$host:${socks ?? http}', 'credentials': authentication.isEmpty ? '' : authentication.first.toString()};
      case 'formatNodes':
        result = content;
      case 'summary':
        final config = loadYaml(content) as Map;
        result = {
          'network': networkOptions(content),
          'dnsYaml': (YamlEditor('')..update([], {if (config['dns'] is Map) for (final entry in (config['dns'] as Map).entries) if (!['enable', 'listen', 'ipv6'].contains(entry.key)) '${entry.key}': plain(entry.value)})).toString(),
          'controller': config['external-controller'] ?? '',
          'secret': config['secret'] ?? '',
          'fakeIpRanges': nodeFakeIpRanges(content),
          'manualNodes': savedManualNodeNames(content),
          'nodes': savedProxyNodeNames(content),
          'host': readSubscriptionHost(content),
          'chains': readProxyChainSets(content),
          'nextChainId': nextProxyChainSetId(content),
          'groups': configGroups(content),
          'managedGroups': readProxyChainGroups(content).keys.toList(),
          'filters': readSubscriptionFilters(content),
          'ipFilters': readGroupIpFilters(content),
          'direct': readGroupDirectOptions(content),
          'reject': readGroupRejectOptions(content),
          'providers': configRuleProviders(content),
          'rules': accessUserRules(content),
          'ruleState': readRuleState(content),
          'allProviders': allRuleProviders(content),
          'policies': configPolicies(content),
          'actions': configActionOrder(content),
        };
      case 'controller':
        result = applyController(content, args);
      case 'network':
        result = applyManagedNetwork(content, args);
      case 'dns':
        final dns = loadYaml(args['yaml'] as String);
        if (dns is! Map) {
          throw const FormatException('DNS configuration must be a YAML mapping');
        }
        final previousDns = (loadYaml(content) as Map)['dns'];
        final nextDns = Map<String, dynamic>.from(plain(dns) as Map);
        for (final key in ['enable', 'listen', 'ipv6']) {
          nextDns.remove(key);
          if (previousDns is Map && previousDns.containsKey(key)) nextDns[key] = plain(previousDns[key]);
        }
        final editor = YamlEditor(content);
        editor.update(['dns'], nextDns);
        result = _normalizeBuiltInGroups(editor.toString());
      case 'addNode':
        final rawLink = (args['link'] as String).trim();
        if (RegExp(r'^[a-zA-Z][a-zA-Z0-9+.-]*://').hasMatch(rawLink)) {
          final parsedNode = parseNodeLink(rawLink);
          if (parsedNode['name'] == _zhDomestic || parsedNode['name'] == _zhForeign) {
            parsedNode['name'] = '${parsedNode['name']} (2)';
          }
          result = addManualNodes(content, [parsedNode]);
        } else {
          final imported = parseMihomoNodes(rawLink);
          final batchNames = {
            for (final n in imported)
              if (n['name'] is String) n['name'] as String
          };
          for (final n in imported) {
            if (n['dialer-proxy'] is String && !batchNames.contains(n['dialer-proxy'])) {
              n['dialer-proxy'] = _convertBuiltInGroupName(n['dialer-proxy'] as String);
            }
            if (n['name'] == _zhDomestic || n['name'] == _zhForeign) {
              n['name'] = '${n['name']} (2)';
            }
          }
          result = addManualNodes(content, imported);
        }
      case 'nodeSchema':
        result = {'protocols': manualNodeOptionTypes, 'fields': mihomoNodeFields};
      case 'readNode':
        result = readManualNode(content, args['name'] as String);
      case 'saveNode':
        final original = args['original'] == null ? null : Map<String, dynamic>.from(args['original']);
        final next = Map<String, dynamic>.from(args['node']);
        final source = YamlEditor(content)..update(['rules'], accessUserRules(content));
        result = saveManualNode(source.toString().split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n'), next, original: original);
        final options = networkOptions(content);
        final policies = options['accessPolicies'];
        if (original != null && options['accessSubRules'] is Map && original['name'] != next['name']) {
          options['accessSubRules'] = {for (final entry in (options['accessSubRules'] as Map).entries) entry.key: [for (final rule in entry.value as List) replaceRulePolicy(rule as String,original['name'] as String,next['name'] as String)]};
        }
        if (original != null && policies is Map && original['name'] != next['name']) {
          options['accessPolicies'] = {for (final entry in policies.entries) entry.key: entry.value == original['name'] ? next['name'] : entry.value};
        }
        if (content.contains(networkPrefix)) result = applyManagedNetwork(result as String, options);
      case 'shareNode':
        final node = readManualNode(content, args['name'] as String);
        result = {'yaml': (YamlEditor('')..update([], node)).toString(), 'link': manualNodeShareLink(node)};
      case 'deleteNode':
        final name = args['name'] as String;
        final options = networkOptions(content);
        final policyRefs = <String>[
          for (final entry in (options['accessPolicies'] as Map? ?? {}).entries)
            if (entry.value == name) entry.key.toString()
        ];
        final sourceRefs = <String>[
          for (final entry in (options['accessSubRules'] as Map? ?? {}).entries)
            if ((entry.value as List).any((r) => rulePolicy(r as String) == name))
              entry.key.toString()
        ];
        final ruleRefs = <String>[
          for (final entry in List<Map>.from(readRuleState(content)['rules']))
            if (rulePolicy(entry['text'] as String) == name) entry['text'] as String
        ];
        if (ruleRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by rules: ${ruleRefs.join('; ')}');
        }
        final parsedForNode = loadYaml(content) as Map;
        final managedForNode = managedSubRuleNames(content);
        final customSubRefs = <String>[
          for (final entry in (parsedForNode['sub-rules'] as Map? ?? {}).entries)
            if (!managedForNode.contains(entry.key))
              for (final rule in (entry.value as List? ?? []))
                if (rule is String && rulePolicy(rule) == name) '${entry.key}: $rule'
        ];
        if (customSubRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by sub-rules: ${customSubRefs.join('; ')}');
        }
        if (policyRefs.isNotEmpty && sourceRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by global via node: ${policyRefs.join(', ')}; source rules: ${sourceRefs.join(', ')}');
        }
        if (policyRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by global via node: ${policyRefs.join(', ')}');
        }
        if (sourceRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by source rules: ${sourceRefs.join(', ')}');
        }
        final nodeState = readRuleState(content);
        final chainRefs = <String>[
          for (final entry in readProxyChainSets(content).entries)
            if ((entry.value['front'] ?? const []).contains(name) ||
                (entry.value['back'] ?? const []).contains(name))
              'Chain ${entry.key}',
        ];
        final dialerRefs = <String>[
          for (final node in (parsedForNode['proxies'] as List? ?? []))
            if (node is Map && node['name'] != name && node['dialer-proxy'] == name)
              'Node: ${node['name']}',
        ];
        final groupFieldRefs = <String>[
          for (final group in (parsedForNode['proxy-groups'] as List? ?? []))
            if (group is Map &&
                ['dialer-proxy', 'mclash-chain-upstream', 'empty-fallback', 'default-selected']
                    .any((key) => group[key] == name))
              'Proxy group: ${group['name']}',
        ];
        final otherRefs = <String>[
          ...dialerRefs,
          ...chainRefs,
          ...groupFieldRefs,
          for (final ref in policyReferences(parsedForNode, name))
            if (ref['kind'] != 'Node' && ref['kind'] != 'Proxy group')
              ref['name'] == null ? ref['kind']! : '${ref['kind']}: ${ref['name']}',
          for (final entry in (nodeState['providers'] as Map).entries)
            if (entry.value is Map && entry.value['proxy'] == name)
              'Rule provider: ${entry.key}',
        ];
        if (otherRefs.isNotEmpty) {
          throw FormatException('Node is still referenced by: ${otherRefs.join('; ')}');
        }
        result = deleteManualNode(content, name);
      case 'reorderNodes':
        result = reorderManualNodes(content, List<String>.from(args['names']));
      case 'host':
        result = editSubscriptionHost(content, args['host'] as String);
      case 'chain':
        result = setProxyChainSet(content, args['id'] as String,
            List<String>.from(args['selected']),
            prepend: args['prepend'] as bool,
            targets: List<String>.from(args['targets']));
      case 'group':
        result = updateConfigGroup(content,
            Map<String, dynamic>.from(args['group']),
            oldName: args['oldName'] as String?,
            filter: args['filter'] as String?,
            ipFilter: args['ipFilter'] as String?,
            includeDirect: args['includeDirect'] as bool?, includeReject: args['includeReject'] as bool?);
      case 'deleteGroup':
        if (!isProtectedConfigGroup(args['name'] as String) && groupDependencies(content,args['name'] as String).isNotEmpty) throw const FormatException('This group is still referenced by rules, groups or chains; update those references first');
        result = deleteConfigGroup(content, args['name'] as String);
      case 'groupReferences':
        result = groupDependencies(content,args['name'] as String);
      case 'resetGroups':
        final defaults = loadYaml(args['template'] as String) as Map;
        final defaultGroups = [
          for (final group in defaults['proxy-groups'] as List? ?? [])
            plain(group) as Map<String, dynamic>
        ];
        final defaultNames = {for (final g in defaultGroups) g['name'] as String};
        final managedGroups = readProxyChainGroups(content).keys.toSet();
        final currentGroups = configGroups(content);
        final removed = [
          for (final g in currentGroups)
            if (!defaultNames.contains(g['name']) && !managedGroups.contains(g['name']))
              g['name'] as String
        ];
        final removedSet = removed.toSet();
        for (final name in removed) {
          final refs = groupDependencies(content, name)
              .where((ref) => !(ref['kind'] == 'Proxy group' && removedSet.contains(ref['name'])))
              .toList();
          if (refs.isNotEmpty) {
            final summary = refs.map((ref) => ref['name'] == null ? ref['kind'] : '${ref['kind']}: ${ref['name']}').join('; ');
            throw FormatException('Group $name is used by: $summary');
          }
        }
        final kept = [
          for (final g in currentGroups)
            if (managedGroups.contains(g['name'])) g
        ];
        var updated = (YamlEditor(content)..update(['proxy-groups'], [...defaultGroups, ...kept])).toString();
        final filters = {for (final name in defaultNames) name: ''};
        updated = writeSubscriptionFilters(updated, filters);
        updated = writeGroupIpFilters(updated, {});
        final defaultDirect = readGroupDirectOptions(args['template'] as String);
        updated = updated.split('\n').where((l) => !l.startsWith(groupDirectPrefix)).join('\n');
        if (defaultDirect.isNotEmpty) updated = writeGroupDirectOptions(updated, defaultDirect);
        final defaultReject = readGroupRejectOptions(args['template'] as String);
        updated = updated.split('\n').where((l) => !l.startsWith(groupRejectPrefix)).join('\n');
        if (defaultReject.isNotEmpty) updated = writeGroupRejectOptions(updated, defaultReject);
        result = applySubscriptionFilters(updated, filters, allowEmpty: true, preserveUse: true);
      case 'reorderGroups':
        result = reorderConfigGroups(content, List<String>.from(args['names']));
      case 'provider':
        final all = allRuleProviders(content);
        final editor = YamlEditor(content)..update(['rule-providers'], all);
        final provider = Map<String,dynamic>.from(args['provider']);
        if (provider['proxy'] != null && !configPolicies(content).contains(provider['proxy'])) throw const FormatException('Invalid download proxy');
        if (provider['mclash-disabled'] == true) {
          final savedCapture = networkOptions(content);
          final targetName = args['name'] as String;
          final previousName = args['oldName'] as String?;
          final sourceRefs = <String>[
            for (final entry in (savedCapture['accessSubRules'] as Map? ?? {}).entries)
              if ((entry.value as List).any((r) => ruleReferencesProvider(r as String, targetName) || (previousName != null && ruleReferencesProvider(r, previousName))))
                entry.key.toString()
          ];
          if (sourceRefs.isNotEmpty) {
            throw FormatException('Rule provider is still referenced by source rules: ${sourceRefs.join(', ')}');
          }
          final dnsRefs = dnsRuleSetProviders((loadYaml(content) as Map)['dns']);
          if (dnsRefs.contains(targetName) || (previousName != null && dnsRefs.contains(previousName))) {
            throw const FormatException('Rule provider is still referenced by DNS; remove the DNS reference first');
          }
        }
        // Read rule state before updateConfigRuleProvider rewrites YAML rules so
        // interleaved enabled/disabled rule order and states stay aligned in-place.
        final entries = List<Map>.from(readRuleState(content)['rules']);
        var updated = updateConfigRuleProvider(editor.toString(), args['name'] as String,
            provider,
            oldName: args['oldName'] as String?);
        final parsed = loadYaml(updated) as Map;
        final dns = parsed['dns'];
        if (args['oldName'] != null && args['oldName'] != args['name'] && dns is Map) {
          final oldName = args['oldName'] as String;
          final newName = args['name'] as String;
          for (final policyField in const ['nameserver-policy', 'proxy-server-nameserver-policy']) {
            if (dns[policyField] is Map) {
              final nextPolicies = <String, dynamic>{};
              var policyChanged = false;
              for (final entry in (dns[policyField] as Map).entries) {
                final oldKey = '${entry.key}';
                final newKey = renameDnsRuleSet(oldKey, oldName, newName);
                if (newKey != oldKey) policyChanged = true;
                nextPolicies[newKey] = plain(entry.value);
              }
              if (policyChanged) {
                updated = (YamlEditor(updated)..update(['dns', policyField], nextPolicies)).toString();
              }
            }
          }
          if (dns['fake-ip-filter'] is List) {
            final ruleMode = isDnsFakeIpRuleMode(dns);
            final nextFilter = <dynamic>[];
            var filterChanged = false;
            for (final item in dns['fake-ip-filter'] as List) {
              if (item is String) {
                final renamed = ruleMode ? renameRuleSetInRule(item, oldName, newName) : renameDnsRuleSet(item, oldName, newName);
                if (renamed != item) filterChanged = true;
                nextFilter.add(renamed);
              } else {
                nextFilter.add(plain(item));
              }
            }
            if (filterChanged) {
              updated = (YamlEditor(updated)..update(['dns', 'fake-ip-filter'], nextFilter)).toString();
            }
          }
        }
        if (args['oldName'] != null && args['oldName'] != args['name']) {
          final oldName = args['oldName'] as String;
          final newName = args['name'] as String;
          for (final entry in entries) {
            entry['text'] = renameRuleSetInRule(entry['text'] as String, oldName, newName);
          }
        }
        final rewroteRules = content.contains(statePrefix) || provider['mclash-disabled'] == true;
        result = rewroteRules ? applyRuleEntries(updated, entries, providers: (loadYaml(updated) as Map)['rule-providers'] as Map) : updated;
        if (provider['mclash-disabled'] == true && ((loadYaml(result as String) as Map)['rule-providers'] as Map).containsKey(args['name'])) throw const FormatException('Disable referencing rules first');
        if (content.contains(networkPrefix)) {
          final capture = networkOptions(result as String);
          if (capture['accessSubRules'] is Map && args['oldName'] != null && args['oldName'] != args['name']) {
            final oldName = args['oldName'] as String;
            final newName = args['name'] as String;
            capture['accessSubRules'] = {for (final entry in (capture['accessSubRules'] as Map).entries) entry.key: [for (final rule in entry.value as List) renameRuleSetInRule(rule as String, oldName, newName)]};
          }
          final prepared = rewroteRules ? (result as String).split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n') : result as String;
          result = applyManagedNetwork(prepared, capture);
        }
      case 'deleteProvider':
        final name = args['name'] as String;
        final entries = List<Map>.from(readRuleState(content)['rules']);
        final options = networkOptions(content);
        final sourceRefs = <String>[
          for (final entry in (options['accessSubRules'] as Map? ?? {}).entries)
            if ((entry.value as List).any((r) => ruleReferencesProvider(r as String, name))) entry.key.toString()
        ];
        if (sourceRefs.isNotEmpty) {
          throw FormatException('Rule provider is still referenced by source rules: ${sourceRefs.join(', ')}');
        }
        final parsedForDelete = loadYaml(content) as Map;
        final managedSubRules = managedSubRuleNames(content);
        final subRuleRefs = (parsedForDelete['sub-rules'] as Map? ?? {}).entries.any((entry) =>
            !managedSubRules.contains(entry.key) &&
            (entry.value as List).any((r) => ruleReferencesProvider(r as String, name)));
        if (entries.any((e) => ruleReferencesProvider(e['text'] as String, name)) || subRuleRefs) {
          throw const FormatException('This provider is still referenced; edit or delete the corresponding RULE-SET rules first');
        }
        final dnsRefs = dnsRuleSetProviders(parsedForDelete['dns']);
        if (dnsRefs.contains(name)) throw const FormatException('Rule provider is still referenced by DNS; remove the DNS reference first');
        final all = allRuleProviders(content)..remove(name);
        result = applyRuleEntries(content,entries,providers:all);
        if (content.contains(networkPrefix)) {
          final prepared = (result as String).split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n');
          result = applyManagedNetwork(prepared, options);
        }
      case 'rules':
        result = updateConfigRules(content, List<String>.from(args['rules'])).split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n');
      case 'ruleEntries':
        result = applyRuleEntries(content, List<Map>.from(args['entries']));
        result = (result as String).split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n');
        if (content.contains(networkPrefix)) result = applyManagedNetwork(result as String, networkOptions(content));
      case 'resetRules':
        final defaults = loadYaml(args['template'] as String) as Map;
        final current = loadYaml(content) as Map;
        final editor = YamlEditor(content);
        editor.update(['geo-auto-update'], false);
        editor.update(['dns'], {...plain(current['dns'] ?? {}) as Map, 'nameserver-policy': {...plain((current['dns'] as Map?)?['nameserver-policy'] ?? {}) as Map, ...plain((defaults['dns'] as Map)['nameserver-policy']) as Map}});
        final native = ruleDefaults();
        final builtinProviders = <String, dynamic>{
          ...native['providers'] as Map,
          ...plain(defaults['rule-providers']) as Map,
        };
        final builtinPaths = <String>{
          for (final p in builtinProviders.values)
            if (p is Map && '${p['path'] ?? ''}'.trim().isNotEmpty)
              '${p['path']}'.trim(),
        };
        final existingProviders = allRuleProviders(content);
        for (final entry in existingProviders.entries) {
          if (builtinProviders.containsKey(entry.key)) continue;
          final path = entry.value is Map ? '${entry.value['path'] ?? ''}'.trim() : '';
          if (path.isNotEmpty && builtinPaths.contains(path)) {
            throw const FormatException('Rule provider path is already in use');
          }
        }
        final providers = {
          ...existingProviders,
          ...builtinProviders,
        };
        result = applyRuleEntries(editor.toString(), List<Map>.from(native['rules']), providers:providers);
        final options = networkOptions(content);
        result = (result as String).split('\n').where((line) => !line.startsWith(accessRulesPrefix)).join('\n');
        if (content.contains(networkPrefix)) result = applyManagedNetwork(result as String, options);
      case 'subscription':
        final mergedSources = mergeSubscriptionSources(List<String>.from(args['sources']), prefixes: args['prefixes'] == null ? null : List<String>.from(args['prefixes']));
        if (args['refresh'] == true && content.contains(statePrefix)) {
          final previousParsed = loadYaml(content) as Map;
          final nextNodes = <String>{
            for (final node in (loadYaml(mergedSources) as Map)['proxies'] as List? ?? [])
              if (node is Map && node['name'] is String) node['name'] as String,
            ...savedManualNodeNames(content),
          };
          final missing = <String>{
            for (final node in previousParsed['proxies'] as List? ?? [])
              if (node is Map && node['name'] is String) node['name'] as String
          }..removeAll(nextNodes);
          for (final entry in List<Map>.from(readRuleState(content)['rules'])) {
            if (entry['enabled'] == false) {
              final target = rulePolicy(entry['text'] as String);
              if (missing.contains(target)) {
                throw FormatException('Node $target was removed from the subscription but is still referenced by disabled rule ${entry['text']}; update the rules first; original configuration retained');
              }
            }
          }
        }
        result = buildSubscriptionConfig(args['template'] as String, mergedSources,
            previousConfig: args['refresh'] == true ? content : null, allowEmpty: args['allowEmpty'] == true);
        final previous = loadYaml(content);
        if (previous is Map) {
          final editor = YamlEditor(result as String);
          for (final key in ['external-controller', 'secret', 'mixed-port', 'authentication']) {
            if (previous.containsKey(key)) editor.update([key], plain(previous[key]));
          }
          result = editor.toString();
        }
        result = canonicalControllerMarker(result as String, force: content.split('\n').any((line) => line.trim() == '# Mclash OpenWrt controller: true'));
        if (content.split('\n').any((line) => line.startsWith(networkPrefix))) {
          final options = networkOptions(content);
          if (args['refresh'] != true) { options.remove('accessPolicies'); options.remove('accessSubRules'); }
          result = applyManagedNetwork(result as String, options);
        }
      case 'resetSubscription':
        final old = loadYaml(content) as Map;
        final editor = YamlEditor(args['template'] as String);
        for (final key in ['external-controller', 'secret', 'mixed-port', 'authentication']) {
          if (old.containsKey(key)) editor.update([key], plain(old[key]));
        }
        final options = networkOptions(content)..remove('accessPolicies')..remove('accessSubRules');
        result = applyManagedNetwork(editor.toString(), options);
        result = canonicalControllerMarker(result as String, force: content.split('\n').any((line) => line.trim() == '# Mclash OpenWrt controller: true'));
      case 'subscriptionSources':
        result = subscriptionSources(content, args['count'] as int, prefixes: args['prefixes'] == null ? null : List<String>.from(args['prefixes']));
      default:
        throw const FormatException('Unsupported configuration operation');
    }
    if (result is String && content.contains(statePrefix)) {
      final oldName = action == 'group' ? args['oldName'] : action == 'saveNode' ? ((args['original'] as Map?)?['name']) : null;
      final newName = action == 'group' ? ((args['group'] as Map?)?['name']) : action == 'saveNode' ? ((args['node'] as Map?)?['name']) : null;
      if (oldName is String && newName is String && oldName != newName) {
        final state = readRuleState(content);
        for (final entry in state['rules'] as List) { entry['text'] = replaceRulePolicy(entry['text'] as String, oldName, newName); }
        for (final p in (state['providers'] as Map).values) { if (p['proxy'] == oldName) p['proxy'] = newName; }
        result = storeRuleState(result,state);
      }
    }
    if (result is String) {
      final oldName = action == 'group' ? args['oldName'] : action == 'saveNode' ? ((args['original'] as Map?)?['name']) : null;
      final newName = action == 'group' ? ((args['group'] as Map?)?['name']) : action == 'saveNode' ? ((args['node'] as Map?)?['name']) : null;
      if (oldName is String && newName is String && oldName != newName) {
        result = renamePolicyReferences(result,oldName,newName);
        final options = networkOptions(result);
        if (options['accessSubRules'] is Map) {
          options['accessSubRules'] = {for (final entry in (options['accessSubRules'] as Map).entries) entry.key: [for (final rule in entry.value as List) replaceRulePolicy(rule as String,oldName,newName)]};
          result = applyManagedNetwork(result,options);
        }
        final config = loadYaml(result);
        if (config is Map && config['proxy-groups'] is List) {
          final editor = YamlEditor(result);
          final groups = config['proxy-groups'] as List;
          for (var i = 0; i < groups.length; i++) {
            if (groups[i]['mclash-chain-upstream'] == oldName) editor.update(['proxy-groups',i,'mclash-chain-upstream'],newName);
          }
          result = editor.toString();
        }
      }
      if (action != 'formatNodes') result = materializeGroupChains(result);
      result = formatProxyNodes(result);
    }
    return jsonEncode({'ok': true, 'value': result});
  } catch (error) {
    // yaml_edit can mis-indent nested flow maps when replacing mixed-style lists.
    // Retry from the original parsed values rather than the failed intermediate edit.
    if (!normalized && error is AssertionError && error.toString().contains('package:yaml_edit')) {
      try { return handle(action, normalize(content), payload, normalized: true); } catch (_) {}
    }
    return jsonEncode({'ok': false, 'error': error.toString()});
  }
}

void main() {
  exportedCall = ((JSString action, JSString content, JSString payload) =>
      handle(action.toDart, content.toDart, payload.toDart).toJS).toJS;
}
