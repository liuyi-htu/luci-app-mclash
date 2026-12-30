import '../../../bin/network.dart' show ipv4Number, validIpv6;

bool _validV6(String address) {
  if (address.contains('.')) {
    final cut = address.lastIndexOf(':');
    final v4 = ipv4Number(address.substring(cut + 1));
    if (cut < 0 || v4 == null) return false;
    address = '${address.substring(0, cut + 1)}${(v4 >> 16).toRadixString(16)}:${(v4 & 65535).toRadixString(16)}';
  }
  return validIpv6(address);
}

const groupPortFilter = 'port';
const _groupPortPrefix = '$groupPortFilter:';

const groupIpFilterLabels = {
  '': 'off',
  'ipv4': 'v4',
  'ipv6': 'v6',
  groupPortFilter: 'port',
  'xxx.*': 'xxx.*',
};

bool isActiveGroupIpFilter(String? filter) =>
    _isIpAddressFilter(filter) || readGroupFilterPorts(filter) != null;

bool _isIpAddressFilter(String? filter) =>
    filter != '' &&
    filter != groupPortFilter &&
    groupIpFilterLabels.containsKey(filter);

final _portDigits = RegExp(r'^[0-9]+$');
final _portSeparators = RegExp('[,，]');

int? _parsePort(Object? input) {
  final value = input?.toString().trim() ?? '';
  if (!_portDigits.hasMatch(value)) return null;
  final port = int.tryParse(value, radix: 10);
  return port != null && port >= 1 && port <= 65535 ? port : null;
}

Set<int>? parseGroupFilterPorts(String input) {
  final ports = <int>{};
  for (final value in input.split(_portSeparators)) {
    final port = _parsePort(value);
    if (port == null) return null;
    ports.add(port);
  }
  return ports;
}

Set<int>? readGroupFilterPorts(String? filter) {
  if (filter == 'port80') return {80};
  if (filter == null || !filter.startsWith(_groupPortPrefix)) return null;
  return parseGroupFilterPorts(filter.substring(_groupPortPrefix.length));
}

final _ipv4Syntax =
    RegExp(r'^(?:(?:0|[1-9][0-9]{0,2})\.){3}(?:0|[1-9][0-9]{0,2})$');
final _ipv6Syntax = RegExp(r'^[a-fA-F0-9:.]+$');

bool matchesGroupIpFilter(Object? server, String? filter, {Object? port}) {
  final ports = readGroupFilterPorts(filter);
  if (ports != null) return ports.contains(_parsePort(port));
  if (!_isIpAddressFilter(filter)) return true;
  if (server is! String) return false;
  final host = server.trim();
  final bracketed = host.startsWith('[') && host.endsWith(']');
  final literal = bracketed ? host.substring(1, host.length - 1) : host;
  if (filter == 'ipv6') {
    if (!literal.contains(':')) return false;
    final address = literal.split('%').first;
    return _ipv6Syntax.hasMatch(address) &&
        _validV6(address);
  }
  if (bracketed ||
      !_ipv4Syntax.hasMatch(literal) ||
      ipv4Number(literal) == null) {
    return false;
  }
  return filter != 'xxx.*' || literal.indexOf('.') == 3;
}
