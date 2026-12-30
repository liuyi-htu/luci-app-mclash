# Mclash user guide

See the [project README](../README.md) for installation and builds. Open **Services → Mclash**. Configuration is stored at `/etc/mclash/config.yaml`, with Mihomo's working directory at `/etc/mclash`.

## Overview and dashboard

**Basic settings** provides service start/stop (two clicks to stop), dashboard access, browser/router latency probes and capture settings. Probes measure HTTPS request time to Telegram, OpenAI, Baidu, Google, YouTube and GitHub; they do not query exit IPs.

The default controller is `0.0.0.0:9097`. Change its address and port under Basic settings. No secret is set by default; the service limits controller access to the router and selected LAN interfaces. Zashboard is hosted on the router and opens separately.

At startup, the validated saved profile is copied to `/var/run/mclash/runtime.yaml`. The core, capture helpers, dashboard and read-only **Runtime configuration** preview use this snapshot. Configuration and settings can be saved while the service is running; pending changes remain in `/etc/mclash/config.yaml` and apply on the next start, including after a process respawn. Saves never restart the service, reject concurrent stale edits, keep the previous file on validation failure and are blocked during startup/stop transitions. Existing running sessions are snapshotted before their first deferred save after an upgrade.

## Subscriptions and nodes

**Subscriptions** manages named airports with independent updates and an **Update all subscriptions** action when multiple sources exist.

- Active downloads use the current runtime proxy port and authentication, including redirects; proxy failures do not fall back to direct downloads. When stopped, subscriptions download directly.
- Existing subscription prefixes remain stable when adding, moving or deleting subscriptions, preserving node references and source policies.
- After a successful update, **Changes** lists added, modified and deleted node names (excluding generated chain aliases).
- Each subscription has a **Resolve node domains to IP** option (off by default). Active updates query the running controller's `/dns/query` API to avoid fake-IP answers; stopped updates use system DNS (`resolveip`). IPv4 is preferred with IPv6 fallback, default and configured fake-IP ranges are rejected, and lookup failures keep domains. Up to four lookups run concurrently with a ten-second budget per subscription. TLS names and WebSocket Host headers preserve original identity, and an embedded node-only cache restores domains when the option is disabled and updated. Independent updates retain peer node addresses.
- Deleting the last subscription requires confirmation and resets the saved profile (including manual nodes, rules, groups, DNS, Host overrides and proxy chains) to the current defaults. Router capture scope, controller credentials, proxy port and proxy authentication are retained; source-specific node policies return to Default. Updating or adding an airport to an existing subscription preserves its rules.

**Add node** accepts share URLs or native Mihomo YAML pasted into the editor or loaded with **Choose file** (UTF-8, up to 8 MiB). YAML supports single nodes, node lists, full configurations with `proxies`, multiple documents, anchors, aliases and merge keys. Only nodes are imported, preserving protocol-specific fields. A saved VMess HTTP/WS Host override applies to all imports while retaining other headers. Conflicting names are renamed automatically with same-batch references updated; duplicate names within the input are rejected.

**Create node** provides protocol-specific fields and an additional-field selector, using JSON for complex maps and lists. Editing manual nodes preserves unrelated parameters; renames update group members, dialers, rules, proxy chains and access-control node policies, and recalculate IP-filtered groups when addresses or ports change. **Share node** always provides complete Mihomo YAML and offers a share link only when importing it would preserve every node option.

**Edit Host** updates VMess HTTP/WS Host headers (accepting both legacy and VMess-specific markers; new saves use the VMess marker). Clearing Host removes the headers and local override while preserving other headers, TLS settings and other protocols; a later subscription update may re-import original headers.

## Proxy groups and chains

- Proxy groups offer four built-in policy choices: off, `DIRECT`, `REJECT` and `DIRECT + REJECT`. New groups default to off; existing choices survive subscription updates and renames. The Foreign group imports only subscription nodes; before subscriptions exist, the initial profile uses a temporary `DIRECT` fallback for core validation.
- Group IP filters intersect the node-name regex: IPv4, IPv6, selected ports (comma-separated, `1–65535`) or `xxx.*` (three-digit first octet). Address filters require literal addresses and do not resolve domains implicitly. Filters survive subscription updates and renames; an empty match without a dynamic source requires a built-in policy.
- Health settings follow the group type. Manual selection shows only the test URL and removes automatic parameters on save. Automatic groups show interval, timeout, lazy checks and expected HTTP status (empty, `*`, `200/204`, `200-299`). Automatic selection adds switch tolerance; load balancing offers `consistent-hashing`, `round-robin` and `sticky-sessions`. Defaults are `300` seconds, `5000` milliseconds, lazy checks enabled and `50` milliseconds tolerance.
- Enabling **Chain proxy** in group editing selects an upstream group or node. Chained members use isolated aliases so other groups and original nodes retain their own routing; disabling chaining removes generated aliases. Cycles and invalid upstreams are rejected. Existing standalone chains remain accessible under **Proxy chains** inside Proxy group management.
- Nodes and groups referenced as upstream proxies, dialers, DNS selectors, providers, listeners, rules or source policies must be detached before deletion. Group deletion lists active and inactive dependencies; renaming updates structured references and DNS outlet selectors while preserving unrelated URLs, paths and query parameters.
- **Restore default proxy groups** (with confirmation) resets built-in Domestic/Foreign groups and filters while blocking removal of custom groups that remain referenced.

## Rules, rule providers and DNS

Default routing uses eight bundled MRS rule providers (about 0.8 MiB) covering AI, YouTube, Telegram, Google and domestic/foreign routing. Providers refresh daily through the Foreign group; automatic full geodata updates are disabled in new defaults, while `GeoIP.dat` and `GeoSite.dat` remain for custom rules. Default rule order and enabled states match the native client: ad blocking, UDP/443 rejection and optional service rules start disabled and remain available. `MATCH` is always enabled and kept last.

- **Rule management** includes rule-provider management and a confirmed **Restore default rules** action. Restoration resets built-in rule providers while preserving nodes, groups, custom providers (rejecting file-path collisions), capture settings and unrelated DNS fields, and rebuilds source-policy rules.
- Disabled rules and providers are stored as private comment metadata while the core receives only enabled entries. Checkboxes preserve choices across subscription updates. A referenced provider cannot be disabled or deleted.
- HTTP rule providers offer `DIRECT`, proxy groups and nodes as download routes.
- **DNS management** edits resolver settings. `enable`, `listen` and `ipv6` are managed by capture and proxy-scope settings, hidden from the editor and preserved on save.

## Capture and boot delay

Automatic capture is disabled by default. Select TUN or TProxy, LAN interfaces (usually `br-lan`) and proxy scope, then save and start.

- **TUN** routes selected TCP/UDP traffic through a virtual interface; stacks: Mixed, System, gVisor and MIPS.
- **TProxy** captures selected TCP/UDP traffic using nftables and policy routing.
- **Boot delay start** optionally waits `1` to `3600` seconds asynchronously at router boot before starting the service; manual start or stop cancels any pending delay.
- **Proxy scope** controls LAN devices, router traffic and IPv6. With **Proxy LAN devices** disabled, only access-control IPs/ranges are captured. Each entry supports **Default**, **Global via node** or **Source rules** (one rule per line ending with `MATCH`; YAML list dashes accepted). Specific-node and source rules run before global rules (putting the core in rule mode), preserve existing hand-written sub-rules, follow list order when overlapping and survive subscription updates. Remove or reset an entry before deleting its referenced node or provider.
- Traffic between LAN devices bypasses capture. Core egress bypass prevents routing loops.
- `firewall4`/nftables are required. Route table `166`, policy preference `1166`, marks `0x166`/`0x167` and the TUN name `Mclash` are reserved. Conflicts are checked before startup; rules apply after core readiness and are cleaned up on stop or exit.

Defaults use fake-ip, DoH, sniffing and Domestic/Foreign groups. DNS listens on `1053` and the mixed port is `7890`. TUN/TProxy redirects ordinary DNS requests in the selected scope to Mihomo; LAN-to-LAN DNS remains direct.

## Core updates

Check official stable releases, update online, or upload a local ELF/gzip core. Validation precedes replacement. An active service resumes after a successful update; a stopped service remains stopped. Replacement or startup failures restore the previous core with its prior runtime snapshot. Updates are blocked during service transitions.

## Logs

| UI name | File | Content |
| --- | --- | --- |
| `mclash.log` | `/var/log/mclash.log` | Lifecycle results, proxy scope, access control, firewall/routes and failures |
| `mihomo.log` | `/var/log/mihomo.log` | Core logs; default level: `error` |
| `update.log` | `/var/log/mclash-update.log` | Core download, validation, replacement and rollback |

Each file is limited to 512 KiB; trimming keeps approximately the newest 256 KiB. The UI shows the last 300 service lines or 100 core/update lines. Startup/stop sections end with a separator. Stored logs use English; the optional Simplified Chinese package translates UI labels and supported service/update log messages in the viewer. Built-in group names and references switch to Chinese when the package is installed; restart the service to refresh dashboard groups.

## Remove

```sh
/etc/init.d/mclash stop
/etc/init.d/mclash disable
opkg remove luci-app-mclash
# APK firmware: apk del luci-app-mclash
/etc/init.d/rpcd restart
```

Configuration retention follows your package manager. Separately installed Mihomo and resource files remain user-managed.
