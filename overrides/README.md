# Configuration module

This directory contains shared Dart configuration processing and locked dependencies.

- `bin/main.dart`: browser bridge for nodes, subscriptions, Host, chains, groups, rules and DNS.
- `bin/network.dart`: OpenWrt capture, proxy scope, access-control policies, DNS and routing settings.
- `bin/access.dart`: IPv4 range-to-CIDR conversion and managed access-rule helpers.
- `bin/rule_state.dart`: rule/provider enable state and DNS `rule-set:` reference helpers.
- `bin/group_chain_bridge.dart` / `bin/group_proxy_chain.dart`: group-scoped chain expansion and reversible metadata adapter.
- `bin/node_domains.dart`: node domain extraction, fake-IP range checks and identity-preserving replacement.
- `bin/subscription_config.dart`: OpenWrt subscription merging, ownership tracking, refresh retention and flow-style proxy formatting.
- `bin/legacy.dart`: migration of legacy Chinese metadata and built-in groups.
- `lib/shared/android/`: parsers, validators and configuration transformations aligned with the Android client.
- `lib/shared/policy_references.dart`: shared policy dependency discovery and safe rename propagation.
- `default-config.yaml`: initial configuration template.
- `pubspec.yaml` / `pubspec.lock`: dependency definitions and locked versions.

Run `./build-overrides.sh` from the project root to generate `overrides.js`, `template.js` and `root/etc/mclash/config.yaml`. Compilation uses `.build-cache/`.

Compiled JS is included; normal SDK packaging and router operation do not require Dart. Recompile after editing this module. See the [project README](../README.md).
