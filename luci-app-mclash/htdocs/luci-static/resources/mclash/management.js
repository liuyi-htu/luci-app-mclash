'use strict';
'require baseclass';
'require ui';
'require mclash.notify as notifications';
'require mclash.overrides as overrides';
'require mclash.template as template';

return baseclass.extend({
	render: function(getContent, saveContent, getRunning, getVersion) {
		var self = this, locked = false, actionButtons = [];
		getVersion = getVersion || getContent;
		function setRunning(active) { locked = !!active; actionButtons.forEach(function(n) { n.disabled = locked || n.mclashBusy; }); }
		function summary() { return overrides.call('summary', getContent()); }
		function notice(err) { notifications.show(err.message || String(err), 'error'); }
		function checkVersion(version) {
			if (version !== getVersion()) throw new Error(_('Configuration was modified elsewhere; reload and retry', 'mclash'));
		}
		function action(label, fn, style, version) {
			var node = E('button', {'type': 'button', 'class': 'btn mclash-button ' + (style || 'cbi-button-action'), 'click': function(ev) {
				var button = ev.currentTarget;
				button.mclashBusy = true; button.disabled = true;
				return Promise.resolve().then(function() {
					return Promise.resolve(getRunning()).then(function(active) {
						if (active) throw new Error(_('Service is starting or exiting; wait before saving', 'mclash'));
						if (version !== undefined) checkVersion(version);
						return fn();
					});
				}).catch(notice).finally(function() { button.mclashBusy = false; button.disabled = locked; });
			}}, [label]);
			actionButtons.push(node); node.disabled = locked; return node;
		}
		function change(op, args, version) {
			if (version === undefined) version = getVersion();
			return Promise.resolve(getRunning()).then(function(active) {
				if (active) throw new Error(_('Service is starting or exiting; wait before saving', 'mclash'));
				checkVersion(version);
				return saveContent(overrides.call(op, getContent(), args), undefined, version);
			}).then(function(message) { if (message) notifications.show(message, 'success'); return message; });
		}
		function field(label, input) {
			input.setAttribute('aria-label', label);
			return E('div', {'class': 'mclash-modal-field'}, [E('label', {'class': 'mclash-modal-label'}, [label]), E('div', {'class': 'mclash-modal-control'}, [input])]);
		}
		function input(value, placeholder) { return E('input', {'class': 'cbi-input-text', 'value': value || '', 'placeholder': placeholder || ''}); }
		function area(value, rows) { var n = E('textarea', {'class': 'cbi-input-textarea mclash-lines', 'rows': rows || 8, 'wrap': 'off', 'spellcheck': 'false'}); n.value = value || ''; return n; }
		function select(values, value) {
			return E('select', {'class': 'cbi-input-select'}, values.map(function(v) { return E('option', {'value': v, 'selected': v === value ? '' : null}, [_( {select:'Manual selection','url-test':'Automatic latency test',fallback:'Failover','load-balance':'Load balancing',file:'Local file',inline:'Inline',domain:'Domain',ipcidr:'IP subnet',classical:'Classical'}[v] || v, 'mclash')]); }));
		}
		function modal(title, fields, save, parent) {
			ui.showModal(title, [E('div', {'class': 'mclash-modal-scroll', 'style': 'max-height:65vh;overflow:auto'}, fields), E('div', {'class': 'right'}, [
				E('button', {'type': 'button', 'class': 'btn mclash-button', 'click': parent || ui.hideModal}, [_('Cancel', 'mclash')]), ' ',
				action(_('Save', 'mclash'), function() { return save().then(function() { (parent || ui.hideModal)(); }); }, 'cbi-button-save', getVersion())
			])]);
		}
		function listRows(items, edit, remove, reorder, label) {
			var version = getVersion();
			return E('div', {}, items.map(function(name, index) {
				return E('div', {'class': 'mclash-actions'}, [E('strong', {'style': 'flex:1;overflow-wrap:anywhere'}, [label ? label(name) : name]),
					edit ? action(_('Edit', 'mclash'), function() { return edit(name); }, null, version) : '',
					reorder && index > 0 ? action('↑', function() { var order = items.slice(); order[index] = order[index - 1]; order[index - 1] = name; return reorder(order).then(ui.hideModal); }, null, version) : '',
					reorder && index < items.length - 1 ? action('↓', function() { var order = items.slice(); order[index] = order[index + 1]; order[index + 1] = name; return reorder(order).then(ui.hideModal); }, null, version) : '',
					remove ? action(_('Delete', 'mclash'), function() { return remove(name).then(ui.hideModal); }, 'cbi-button-negative', version) : ''
				]);
			}));
		}
		function openNodes() {
			var s = summary(), link = area('', 8), reading = false;
			var add = action(_('Add', 'mclash'), function() {
				if (reading) throw new Error(_('Wait for the node file to finish loading.', 'mclash'));
				return change('addNode', {link: link.value.trim()}).then(ui.hideModal);
			}, 'cbi-button-save');
			var file = E('input', {'type': 'file', 'accept': '.yaml,.yml,.txt,application/yaml,text/yaml,text/plain', 'style': 'display:none', 'change': function() {
				var selected = file.files && file.files[0];
				if (!selected || reading) return;
				if (selected.size > 8 * 1024 * 1024) {
					notice(new Error(_('Node input exceeds 8 MiB', 'mclash'))); file.value = ''; return;
				}
				reading = true; add.mclashBusy = true; add.disabled = true; link.disabled = true; choose.disabled = true;
				return selected.arrayBuffer().then(function(bytes) {
					link.value = new TextDecoder('utf-8', {fatal: true}).decode(bytes);
				}).catch(function() {
					notice(new Error(_('Unable to read node file; select a UTF-8 YAML file.', 'mclash')));
				}).finally(function() {
					reading = false; add.mclashBusy = false; add.disabled = locked; link.disabled = false; choose.disabled = false; file.value = '';
				});
			}});
			var choose = E('button', {'type': 'button', 'class': 'btn mclash-button', 'click': function() { file.click(); }}, [_('Choose file', 'mclash')]);
			ui.showModal(_('Add node', 'mclash'), [
				E('div', {'class': 'mclash-modal-scroll', 'style': 'max-height:65vh;overflow:auto'}, [
					listRows(s.manualNodes, editNode, function(name) { return change('deleteNode', {name: name}); }, function(names) { return change('reorderNodes', {names: names}); }),
					action(_('Create node', 'mclash'), function() { editNode(null); }),
					field(_('Node URL or Mihomo YAML', 'mclash'), link),
					file, choose
				]),
				E('div', {'class': 'right'}, [E('button', {'class': 'btn mclash-button', 'click': ui.hideModal}, [_('Cancel', 'mclash')]), ' ', add])
			]);
		}
		function editNode(name) {
			var original = name ? overrides.call('readNode', getContent(), {name:name}) : null;
			var draft = Object.assign({}, original || {type:'vmess'}), schema = overrides.call('nodeSchema', getContent());
			var type = select(Object.keys(schema.protocols), draft.type), fields = E('div'), readers = [];
			function collect() { readers.forEach(function(read) { read(); }); }
			function render() {
				while (fields.firstChild) fields.removeChild(fields.firstChild);
				readers = [];
				var options = Object.assign({name:'text'}, schema.fields.BasicOption || {}, schema.fields[schema.protocols[type.value]] || {});
				var common = ['name','server','port','uuid','password','cipher','network','tls'];
				var keys = common.filter(function(key) { return key in options; }).concat(Object.keys(draft).filter(function(key) { return key !== 'type' && common.indexOf(key) < 0; }));
				function addField(key) {
					var kind = options[key] || 'json', value = draft[key], control;
					if (kind === 'flag') control = select(['','true','false'], value == null ? '' : String(value));
					else if (kind === 'text' || kind === 'integer') control = input(value == null ? '' : String(value));
					else { control = area(value == null ? '' : JSON.stringify(value, null, 2), 4); control.setAttribute('placeholder', 'JSON'); }
					if (/password|private-key|psk|token/.test(key) && kind === 'text') control.setAttribute('type','password');
					fields.appendChild(field(key, control));
					readers.push(function() {
						var raw = control.value;
						if (!raw.trim()) { delete draft[key]; return; }
						if (kind === 'integer') {
							if (!/^-?\d+$/.test(raw.trim()) || !Number.isSafeInteger(Number(raw))) throw new Error(_('Enter an integer for ', 'mclash') + key);
							draft[key] = Number(raw);
						} else if (kind === 'flag') draft[key] = raw === 'true';
						else if (kind === 'text') draft[key] = raw;
						else { try { draft[key] = JSON.parse(raw); } catch (error) { throw new Error(_('Enter valid JSON for ', 'mclash') + key); } }
					});
				}
				keys.forEach(addField);
				var extra = select([''].concat(Object.keys(options).filter(function(key) { return keys.indexOf(key) < 0 && key !== 'type'; })), '');
				extra.addEventListener('change', function() {
					if (!extra.value) return;
					try { collect(); } catch (err) { notice(err); return; }
					var key = extra.value; draft[key] = options[key] === 'flag' ? false : ''; render();
				});
				fields.appendChild(field(_('Additional field', 'mclash'), extra));
			}
			type.addEventListener('change', function() {
				try { collect(); } catch (err) { type.value = draft.type; notice(err); return; }
				var keep = schema.fields[schema.protocols[type.value]] || {};
				Object.keys(draft).forEach(function(key) { if (key !== 'name' && key !== 'type' && !(key in keep) && !(key in (schema.fields.BasicOption || {}))) delete draft[key]; });
				draft.type = type.value; render();
			});
			render();
			function showEditor() { modal(_('Manual node', 'mclash'), [field(_('Protocol', 'mclash'), type), fields,
				name ? action(_('Share node', 'mclash'), function() {
					var shared = overrides.call('shareNode', getContent(), {name:name}), yaml = area(shared.yaml, 10), link = area(shared.link || '', 4);
					yaml.readOnly = true; link.readOnly = true;
					ui.showModal(_('Share node', 'mclash'), [field(_('Mihomo YAML', 'mclash'), yaml), shared.link ? field(_('Share link', 'mclash'), link) : E('span'), E('button', {'class':'btn mclash-button',click:showEditor}, [_('Back', 'mclash')])]);
				}) : E('span')], function() { collect(); draft.type = type.value; return change('saveNode', {node:draft,original:original}); }, openNodes); }
			showEditor();
		}
		function openHost() {
			var host = input(summary().host, _('Leave empty to clear', 'mclash'));
			modal(_('Edit Host', 'mclash'), [field(_('VMess HTTP / WS Host', 'mclash'), host)], function() { return change('host', {host: host.value.trim()}); });
		}
		function orderedChoices(names, selected, onChange, sortable) {
			var order = selected.concat(names.filter(function(n) { return selected.indexOf(n) < 0; }));
			var picked = new Set(selected), excluded = new Set(), container = E('div');
			function move(name, neighbor) {
				var from = order.indexOf(name), to = order.indexOf(neighbor);
				order[from] = neighbor; order[to] = name; render();
			}
			function render() {
				while (container.firstChild) container.removeChild(container.firstChild);
				var visible = order.filter(function(name) { return !excluded.has(name); });
				visible.forEach(function(name, index) {
					var box = E('input', {'type': 'checkbox', 'checked': picked.has(name) ? '' : null, 'change': function() { if (box.checked) picked.add(name); else picked.delete(name); if (onChange) onChange(); }});
					container.appendChild(E('div', {'class': 'mclash-actions'}, [E('label', {'style': 'flex:1'}, [box, ' ', name]),
						sortable ? E('button', {'type': 'button', 'class': 'btn mclash-button', 'disabled': index === 0 ? '' : null, 'click': function() { if (index > 0) move(name, visible[index - 1]); }}, ['↑']) : '',
						sortable ? E('button', {'type': 'button', 'class': 'btn mclash-button', 'disabled': index === visible.length - 1 ? '' : null, 'click': function() { if (index < visible.length - 1) move(name, visible[index + 1]); }}, ['↓']) : ''
					]));
				});
			}
			render();
			return {element: container, value: function() { return order.filter(function(n) { return picked.has(n); }); }, exclude: function(names) {
				excluded = new Set(names); names.forEach(function(name) { picked.delete(name); }); render();
			}};
		}
		function editChain(id) {
			var s = summary(), roles = s.chains[id] || {};
			var selected = orderedChoices(s.nodes, roles.front || roles.back || [], function() { targets.exclude(selected.value()); }, true);
			var targets = orderedChoices(s.nodes, roles.frontTargets || roles.backTargets || [], function() { selected.exclude(targets.value()); });
			targets.exclude(selected.value());
			selected.exclude(targets.value());
			modal(_('Chain ', 'mclash') + id, [field(_('Pre-proxy nodes (in connection order)', 'mclash'), selected.element), field(_('Target nodes', 'mclash'), targets.element)], function() {
				return change('chain', {id: id, selected: selected.value(), targets: targets.value(), prepend: true});
			}, openChains);
		}
		function openChains() {
			var s = summary();
			ui.showModal(_('Proxy chains', 'mclash'), [E('div', {'class': 'mclash-modal-scroll', 'style': 'max-height:65vh;overflow:auto'}, [listRows(Object.keys(s.chains), editChain, function(id) { return change('chain', {id: id, selected: [], targets: [], prepend: !s.chains[id].back}); })]),
				E('div', {'class': 'mclash-actions'}, [E('button', {'class': 'btn mclash-button', 'click': openGroups}, [_('Close', 'mclash')])])]);
		}
		function editGroup(oldName) {
			var s = summary(), group = s.groups.find(function(g) { return g.name === oldName; }) || {type: 'select'};
			var name = input(oldName), type = select(['select', 'url-test', 'fallback', 'load-balance'], group.type);
			var chain = select(['off','on'], group['mclash-chain-upstream'] ? 'on' : 'off');
			var choices = [''].concat(s.groups.map(function(g){return g.name;}).concat(s.nodes || []).filter(function(n){return n !== oldName && n !== 'GLOBAL';}));
			if (group['mclash-chain-upstream'] && choices.indexOf(group['mclash-chain-upstream']) < 0) choices.push(group['mclash-chain-upstream']);
			var upstream = select(Array.from(new Set(choices)), group['mclash-chain-upstream'] || '');
			var upstreamField = field(_('Upstream proxy', 'mclash'), upstream);
			function showUpstream() { upstreamField.setAttribute('style',chain.value === 'on' ? '' : 'display:none'); }
			chain.addEventListener('change',showUpstream);showUpstream();
			var filter = input(s.filters[oldName] || '', _('Leave empty to match all nodes', 'mclash'));
			var savedIp = (s.ipFilters || {})[oldName] || '', portMode = /^port(?::|80$)/.test(savedIp);
			var ipFilter = select(['off','ipv4','ipv6','port','xxx.*'], portMode ? 'port' : (savedIp || 'off'));
			var ports = input(savedIp === 'port80' ? '80' : (portMode ? savedIp.slice(5) : '80,443'));
			var portField = field(_('Node ports (comma separated)', 'mclash'), ports);
			function showPorts() { portField.setAttribute('style', ipFilter.value === 'port' ? '' : 'display:none'); }
			ipFilter.addEventListener('change', showPorts); showPorts();
			var members = group.proxies || [], rejectOptions = s.reject || {};
			var hasDirect = s.direct[oldName] != null ? s.direct[oldName] : members.indexOf('DIRECT') >= 0;
			var hasReject = rejectOptions[oldName] != null ? rejectOptions[oldName] : members.indexOf('REJECT') >= 0;
			var builtin = select(['off', 'DIRECT', 'REJECT', 'DIRECT + REJECT'], hasDirect ? (hasReject ? 'DIRECT + REJECT' : 'DIRECT') : (hasReject ? 'REJECT' : 'off'));
			var domesticUrl = 'http://connect.rom.miui.com/generate_204', foreignUrl = 'https://www.gstatic.com/generate_204';
			var domestic = oldName === '🚀 Domestic' || oldName === '🚀 ' + _('Domestic', 'mclash');
			var url = input(group.url || (domestic ? domesticUrl : foreignUrl)), interval = input(group.interval == null || (group.type === 'select' && group.interval === 0) ? '300' : String(group.interval));
			var timeout = input(String(group.timeout == null ? 5000 : group.timeout)), tolerance = input(String(group.tolerance == null ? 50 : group.tolerance));
			var lazy = select(['on', 'off'], group.lazy !== false ? 'on' : 'off');
			var strategies = ['consistent-hashing','round-robin','sticky-sessions'];
			if (group.strategy && strategies.indexOf(group.strategy) < 0) strategies.push(group.strategy);
			var strategy = select(strategies, group.strategy || 'consistent-hashing');
			var statusEdited = Object.prototype.hasOwnProperty.call(group, 'expected-status');
			function defaultStatus() { return [domesticUrl,foreignUrl,'http://www.gstatic.com/generate_204'].indexOf(url.value.trim()) >= 0 ? '204' : ''; }
			var status = input(statusEdited ? String(group['expected-status']) : defaultStatus(), _('Leave empty for any status', 'mclash'));
			status.addEventListener('input', function() { statusEdited = true; });
			url.addEventListener('input', function() { if (!statusEdited) status.value = defaultStatus(); });
			var intervalField = field(_('Test interval (seconds)', 'mclash'), interval);
			var toleranceField = field(_('Switch tolerance (milliseconds)', 'mclash'), tolerance), strategyField = field(_('Load balancing strategy', 'mclash'), strategy);
			var advanced = E('div', {'class': 'mclash-health-settings'}, [field(_('Test timeout (milliseconds)', 'mclash'), timeout), field(_('Lazy health checks', 'mclash'), lazy), field(_('Expected HTTP status', 'mclash'), status)]);
			function fillTestDefaults() {
				if (!url.value.trim()) url.value = domestic ? domesticUrl : foreignUrl;
				if (!interval.value.trim()) interval.value = '300';
				if (!statusEdited) status.value = defaultStatus();
				var active = type.value !== 'select';
				intervalField.setAttribute('style', active ? '' : 'display:none');
				advanced.setAttribute('style', active ? '' : 'display:none');
				toleranceField.setAttribute('style', type.value === 'url-test' ? '' : 'display:none');
				strategyField.setAttribute('style', type.value === 'load-balance' ? '' : 'display:none');
			}
			type.addEventListener('change', fillTestDefaults); fillTestDefaults();
			if (oldName === '🚀 Domestic' || oldName === '🌍 Foreign' || oldName === '🚀 ' + _('Domestic', 'mclash') || oldName === '🌍 ' + _('Foreign', 'mclash')) name.disabled = true;
			modal(_('Proxy group', 'mclash'), [field(_('Name', 'mclash'), name), field(_('Type', 'mclash'), type), field(_('Chain proxy', 'mclash'), chain), upstreamField, field(_('Node matching regex', 'mclash'), filter), field(_('Node IP filter', 'mclash'), ipFilter), portField, field(_('Built-in policies', 'mclash'), builtin), field(_('Test URL', 'mclash'), url), intervalField, toleranceField, strategyField, advanced], function() {
				fillTestDefaults();
				var next = Object.assign({}, group, {name: name.value.trim(), type: type.value});
				if (chain.value === 'on') {
					if (!upstream.value || upstream.value === next.name) throw new Error(_('Select an upstream proxy', 'mclash'));
					next['mclash-chain-upstream'] = upstream.value;
				} else delete next['mclash-chain-upstream'];
				var address;
				try { address = new URL(url.value.trim()); } catch (_) {}
				if (!address || ['http:','https:'].indexOf(address.protocol) < 0 || !address.hostname) throw new Error(_('Enter a valid HTTP or HTTPS test URL', 'mclash'));
				next.url = url.value.trim();
				var active = type.value !== 'select';
				var allowed = active ? ['interval', 'timeout', 'lazy', 'expected-status', 'max-failed-times'] : [];
				if (type.value === 'url-test') allowed.push('tolerance');
				if (type.value === 'load-balance') {
					allowed.push('strategy');
					if (['consistent-hashing', 'sticky-sessions'].indexOf(strategy.value) >= 0) allowed.push('hash-key');
				}
				['interval', 'timeout', 'lazy', 'expected-status', 'max-failed-times', 'tolerance', 'strategy', 'hash-key'].forEach(function(key) { if (allowed.indexOf(key) < 0) delete next[key]; });
				if (active) {
					var n = Number(interval.value), ms = Number(timeout.value), expected = status.value.trim();
					if (!Number.isSafeInteger(n) || n < 0) throw new Error(_('The interval must be a non-negative integer', 'mclash'));
					if (!timeout.value.trim() || !Number.isSafeInteger(ms) || ms <= 0) throw new Error(_('The test timeout must be a positive integer', 'mclash'));
					var validStatus = !expected || expected === '*' || expected.split('/').every(function(part) {
						if (!/^\d{3}(?:-\d{3})?$/.test(part)) return false;
						var bounds = part.split('-').map(Number);
						return bounds.every(function(code) { return code >= 100 && code <= 599; }) && (bounds.length === 1 || bounds[0] <= bounds[1]);
					});
					if (!validStatus) throw new Error(_('Invalid expected status; use 204, 200/204, 200-299, * or leave empty', 'mclash'));
					next.interval = n; next.timeout = ms; next.lazy = lazy.value === 'on';
					if (expected) next['expected-status'] = expected; else delete next['expected-status'];
				}
				if (type.value === 'url-test') {
					var threshold = Number(tolerance.value);
					if (!tolerance.value.trim() || !Number.isSafeInteger(threshold) || threshold < 0) throw new Error(_('Switch tolerance must be a non-negative integer', 'mclash'));
					next.tolerance = threshold;
				} else delete next.tolerance;
				if (type.value === 'load-balance') next.strategy = strategy.value; else delete next.strategy;
				var ip = ipFilter.value === 'off' ? '' : ipFilter.value;
				if (ip === 'port') {
					var values = ports.value.split(/[,，]/).map(function(p) { return p.trim(); });
					if (!values.length || !values.every(function(p) { return /^\d+$/.test(p) && Number(p) >= 1 && Number(p) <= 65535; })) throw new Error(_('Enter ports between 1 and 65535, separated by commas', 'mclash'));
					ip = 'port:' + Array.from(new Set(values.map(Number))).join(',');
				}
				var args = {group: next, oldName: oldName || null, includeDirect: builtin.value.indexOf('DIRECT') >= 0, includeReject: builtin.value.indexOf('REJECT') >= 0};
				if (!oldName || filter.value.trim() !== (s.filters[oldName] || '')) args.filter = filter.value.trim();
				if (!oldName || ip !== (savedIp === 'port80' ? 'port:80' : savedIp)) args.ipFilter = ip;
				return change('group', args);
			}, openGroups);
		}
		function openGroups() {
			var s = summary(), names = s.groups.map(function(g) { return g.name; });
			ui.showModal(_('Proxy group management', 'mclash'), [listRows(names, function(name) {
				if (s.managedGroups.indexOf(name) >= 0) throw new Error(_('Edit this group in Proxy chains', 'mclash'));
				editGroup(name);
			}, function(name) {
				var refs = overrides.call('groupReferences',getContent(),{name:name});
				if (refs.length) throw new Error(_('Group is used by', 'mclash') + ': ' + refs.map(function(ref){return _(ref.kind,'mclash') + (ref.name ? ': ' + ref.name : '');}).join('; '));
				return change('deleteGroup', {name: name});
			}, function(names) { return change('reorderGroups', {names: names}); }, function(name) { return name === '🚀 Domestic' ? '🚀 ' + _('Domestic', 'mclash') : name === '🌍 Foreign' ? '🌍 ' + _('Foreign', 'mclash') : name; }),
				E('div', {'class': 'mclash-actions'}, [
					Object.keys(s.chains || {}).length ? action(_('Proxy chains', 'mclash'), openChains) : E('span'),
					action(_('Add proxy group', 'mclash'), function() { editGroup(null); }),
					action(_('Restore default proxy groups', 'mclash'), function() {
						var defaultNames = ['🚀 Domestic', '🌍 Foreign', '🚀 ' + _('Domestic', 'mclash'), '🌍 ' + _('Foreign', 'mclash')];
						var managed = s.managedGroups || [];
						var removed = names.filter(function(name) { return defaultNames.indexOf(name) < 0 && managed.indexOf(name) < 0; });
						removed.forEach(function(name) {
							var refs = overrides.call('groupReferences', getContent(), {name: name}).filter(function(ref) { return !(ref.kind === 'Proxy group' && removed.indexOf(ref.name) >= 0); });
							if (refs.length) throw new Error(name + ' - ' + _('Group is used by', 'mclash') + ': ' + refs.map(function(ref) { return _(ref.kind, 'mclash') + (ref.name ? ': ' + ref.name : ''); }).join('; '));
						});
						ui.showModal(_('Restore default proxy groups', 'mclash'), [
							E('div', {'class': 'mclash-actions'}, [
								E('button', {'type': 'button', 'class': 'btn mclash-button', 'click': openGroups}, [_('Cancel', 'mclash')]),
								action(_('Confirm', 'mclash'), function() { return change('resetGroups', {template: template.text}).then(openGroups); }, 'cbi-button-save')
							])
						]);
					}),
					E('button', {'class': 'btn mclash-button', 'click': ui.hideModal}, [_('Close', 'mclash')])
				])]);
		}
		function editProvider(oldName) {
			var s = summary(), provider = (s.allProviders || s.providers)[oldName] || {type: 'http', behavior: 'domain', format: 'yaml', interval: 86400};
			var foreignPolicy = '🌍 ' + _('Foreign', 'mclash'), defaultDownload = s.policies.indexOf(foreignPolicy) >= 0 ? foreignPolicy : (s.policies.indexOf('🌍 Foreign') >= 0 ? '🌍 Foreign' : 'DIRECT');
			var downloadProxy = select(['DIRECT'].concat(s.policies.filter(function(p) { return ['DIRECT','REJECT','REJECT-DROP','PASS','COMPATIBLE','GLOBAL'].indexOf(p) < 0; })), provider.proxy || defaultDownload);
			var enabled = select(['on','off'], provider['mclash-disabled'] === true ? 'off' : 'on');
			var name = input(oldName), type = select(['http', 'file', 'inline'], provider.type);
			var behavior = select(['domain', 'ipcidr', 'classical'], provider.behavior), format = select(['yaml', 'text', 'mrs'], provider.format || 'yaml');
			var url = input(provider.url), path = input(provider.path), interval = input(provider.interval == null ? '' : String(provider.interval));
			var payload = area((provider.payload || []).join('\n'));
			var statusField = field(_('Enabled', 'mclash'), enabled);
			modal(_('Rule provider', 'mclash'), [statusField, field(_('Name', 'mclash'), name), field(_('Source', 'mclash'), type), field(_('Behavior', 'mclash'), behavior), field(_('Format', 'mclash'), format), field(_('Download URL', 'mclash'), url), field(_('Download via', 'mclash'), downloadProxy), field(_('File path', 'mclash'), path), field(_('Update interval (seconds)', 'mclash'), interval), field(_('Inline rules (one per line)', 'mclash'), payload)], function() {
				var next = Object.assign({}, provider, {type: type.value, behavior: behavior.value, format: format.value});
				if (enabled.value === 'off') next['mclash-disabled'] = true; else delete next['mclash-disabled'];
				delete next.url; delete next.payload; delete next.interval; delete next.path;
				if (type.value === 'http') {
					next.proxy = downloadProxy.value;
					next.url = url.value.trim();
					if (interval.value.trim()) { var n = Number(interval.value); if (!Number.isInteger(n) || n < 0) throw new Error(_('The interval must be a non-negative integer', 'mclash')); next.interval = n; }
				}
				if (type.value !== 'http') delete next.proxy;
				if (type.value !== 'inline' && path.value.trim()) next.path = path.value.trim();
				if (type.value === 'inline') next.payload = payload.value.split(/\r?\n/).map(function(line) { return line.trim(); }).filter(Boolean);
				return change('provider', {name: name.value.trim(), oldName: oldName || null, provider: next});
			}, openProviders);
		}
		function openProviders() {
			var providers = summary().allProviders || summary().providers, names = Object.keys(providers);
			var version = getVersion();
			var rows = listRows(names, editProvider, function(name) { return change('deleteProvider', {name: name}); });
			Array.from(rows.children).forEach(function(row,index) {
				var name = names[index], box = E('input', {type:'checkbox','aria-label':_('Enabled', 'mclash'),checked:providers[name]['mclash-disabled']!==true?'':null,change:function() {
					var provider = Object.assign({},providers[name]);
					if (box.checked) delete provider['mclash-disabled']; else provider['mclash-disabled']=true;
					return change('provider',{name:name,oldName:name,provider:provider},version).then(openProviders).catch(function(err){notice(err);openProviders();});
				}});row.appendChild(box);
			});
			ui.showModal(_('Rule provider management', 'mclash'), [rows,
				E('div', {'class': 'mclash-actions'}, [action(_('Add rule provider', 'mclash'), function() { editProvider(null); }), E('button', {'class': 'btn mclash-button', 'click': ui.hideModal}, [_('Close', 'mclash')])])]);
		}

        function ruleEntries() {
            var s = summary();
            return s.ruleState ? s.ruleState.rules.map(function(e) { return Object.assign({}, e); }) : s.rules.map(function(r) { return {text:r,enabled:true}; });
        }
        function saveRules(entries, version) {
            return summary().ruleState ? change('ruleEntries', {entries:entries}, version) : change('rules',{rules:entries.map(function(e){return e.text;})}, version);
        }
        function editRule(index) {
            var entries = ruleEntries(), rule = input(index == null ? '' : entries[index].text);
            modal(_('Rule', 'mclash'), [field(_('Rule', 'mclash'), rule)], function() {
                var value = rule.value.trim();
                if (!value || /[\r\n]/.test(value)) throw new Error(_('Enter one rule', 'mclash'));
                if (index == null) entries.push({text:value,enabled:true}); else entries[index].text = value;
                return saveRules(entries);
            }, openRules);
        }
        function openRules() {
            var entries = ruleEntries(), indices = entries.map(function(_,i){return String(i);});
            var version = getVersion();
            var rows = listRows(indices,function(i){editRule(Number(i));},function(i){return saveRules(entries.filter(function(_,j){return j!==Number(i);}));},
                function(order){return saveRules(order.map(function(i){return entries[Number(i)];}));},
                function(i){return (Number(i)+1)+'-'+entries[Number(i)].text;});
            if (summary().ruleState) Array.from(rows.children).forEach(function(row,i) {
                var box=E('input',{type:'checkbox',checked:entries[i].enabled!==false?'':null,disabled:/^\s*MATCH\s*,/i.test(entries[i].text)?'':null,
                    change:function(){entries[i].enabled=box.checked;return saveRules(entries, version).then(openRules).catch(function(err){notice(err);openRules();});}});
                row.appendChild(box);
            });
            ui.showModal(_('Rule management', 'mclash'),[rows,E('div',{'class':'mclash-actions'},[
                action(_('Add rule', 'mclash'),function(){editRule(null);}),
                action(_('Rule providers', 'mclash'),openProviders),
                action(_('Restore default rules', 'mclash'),function(){
                    ui.showModal(_('Restore default rules', 'mclash'),[
                        E('button',{'class':'btn',click:openRules},[_('Cancel', 'mclash')]),
                        action(_('Confirm', 'mclash'),function(){return change('resetRules',{template:template.text}).then(openRules);})]);
                }), E('button',{'class':'btn mclash-button',click:ui.hideModal},[_('Close', 'mclash')])])]);
        }
		function openDNS() {
			var dns = area(summary().dnsYaml || '{}\n', 16);
			modal(_('DNS management', 'mclash'), [field(_('DNS configuration (YAML)', 'mclash'), dns)], function() {
				return change('dns', {yaml: dns.value});
			});
		}
		var actions = {
			addNode: [_('Add node', 'mclash'), openNodes], host: [_('Edit Host', 'mclash'), openHost],
			groups: [_('Proxy group management', 'mclash'), openGroups], rules: [_('Rule management', 'mclash'), openRules], dns: [_('DNS management', 'mclash'), openDNS]
		};
		var menu = E('div', {'class': 'mclash-rule-groups'});
		var icons = {addNode: '+', host: '⌘', groups: '◈', rules: '≡', dns: '⌕'};
		function refreshMenu() {
			while (menu.firstChild) menu.removeChild(menu.firstChild);
			var order;
			try { order = summary().actions; } catch (_) { order = Object.keys(actions); }
			order = order.slice();
			if (order.indexOf('groups') < 0 && order.indexOf('prependProxy') >= 0) order.push('groups');
			if (order.indexOf('rules') < 0 && order.indexOf('ruleProviders') >= 0) order.push('rules');
			if (order.indexOf('dns') < 0) order.push('dns');
			[
				{key:'nodes',title:_('Node management', 'mclash'),keys:['addNode','host']},
				{key:'rules',title:_('Policies and rules', 'mclash'),keys:['groups','rules','dns']}
			].forEach(function(group) {
				var tiles = group.keys.filter(function(key) { return order.indexOf(key) >= 0; }).map(function(key) {
					var tile = action(actions[key][0], actions[key][1], 'mclash-rule-tile');
					tile.setAttribute('aria-label', actions[key][0]);
					tile.textContent = '';
					tile.appendChild(E('span', {'class': 'mclash-rule-icon', 'aria-hidden': 'true'}, [icons[key]]));
					tile.appendChild(E('span', {'class': 'mclash-rule-label'}, [actions[key][0]]));
					tile.appendChild(E('span', {'class': 'btn cbi-button cbi-button-action mclash-rule-arrow', 'aria-hidden': 'true', 'data-prefix': _('Configure ', 'mclash')}, ['›']));
					return tile;
				});
				if (tiles.length) menu.appendChild(E('section',{'class':'mclash-settings-card','data-settings-group':group.key},[E('h3',{'class':'mclash-category-title'},[group.title]),E('div',{'class':'mclash-rule-grid'},tiles)]));
			});
		}
		refreshMenu();
		return {element: menu, refresh: refreshMenu, setRunning:setRunning};
	}
});
