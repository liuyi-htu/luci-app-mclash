#!/usr/bin/env python3
"""Exercise destructive failure paths with isolated fake core/service commands."""
from pathlib import Path
import os
import json
import shutil
import socket
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import subprocess
import tempfile
import unittest
import time

ROOT = Path(__file__).resolve().parents[1]


class BackendTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.base = Path(self.temp.name)
        self.config = self.base / 'config.yaml'
        self.upload = self.base / 'config.upload.yaml'
        self.lock = self.base / 'operation.lock'
        self.calls = self.base / 'calls'
        self.config.write_text('valid old config\n')
        core = self.base / 'mihomo'
        core.write_text('''#!/bin/sh
if [ "$1" = -v ]; then echo "Mihomo test"; exit 0; fi
while [ "$#" -gt 0 ]; do
  if [ "$1" = -f ]; then shift; grep -q '^valid' "$1"; exit $?; fi
  shift
done
exit 1
''')
        core.chmod(0o755)
        init = self.base / 'init'
        init.write_text('#!/bin/sh\nprintf "%s\\n" "$1" >> "' + str(self.calls) + '"\n')
        init.chmod(0o755)
        network = self.base / 'network'
        network.write_text('#!/bin/sh\nexit 0\n')
        network.chmod(0o755)
        lock_source = (ROOT / 'root/usr/libexec/mclash-lock').read_text().replace('mkdir -p /var/lock', ':')
        (self.base / 'lock-helper').write_text(lock_source)
        source = (ROOT/'root/usr/libexec/mclash-ui').read_text()
        for original, replacement in {
            '/var/run/mclash': str(self.base/'runtime'), '/var/lock/mclash-config.lock': str(self.base/'config.lock'), '/etc/mclash/domains.request.json': str(self.base/'domains.request.json'),
            '/usr/libexec/mclash-lock': str(self.base/'lock-helper'), '/usr/bin/mihomo': str(core),
            '/usr/libexec/mclash-timeout': str(ROOT / 'root/usr/libexec/mclash-timeout'),
            '/etc/init.d/mclash': str(init),
            '/etc/mclash/config.upload.yaml': str(self.upload),
            '/etc/mclash/config.yaml': str(self.config),
            '/etc/mclash/subscription.url': str(self.base/'url'), '/tmp/mclash-subscription.XXXXXX': str(self.base/'fetch.XXXXXX'), '/tmp/mclash-subscription-headers.XXXXXX': str(self.base/'headers.XXXXXX'), '/etc/mclash/api.request.json': str(self.base/'request'), '/usr/bin/curl': str(self.base/'curl'), '/var/lock/mclash-ui.lock': str(self.lock), '/var/log': str(self.base / 'logs'),
            '/usr/libexec/mclash-log': str(self.base / 'log-helper'),
            '/usr/libexec/mclash-network': str(network),
            '/usr/libexec/mclash-config-language': 'cat',
            '/etc/mclash/.config.XXXXXX': str(self.base/'.config.XXXXXX'),
            'mkdir -p /var/lock': ':',
        }.items():
            source = source.replace(original, replacement)
        log_source = (ROOT / 'root/usr/libexec/mclash-log').read_text().replace('/var/log', str(self.base / 'logs')).replace('/var/lock/mclash-log', str(self.base / 'log-lock'))
        (self.base / 'log-helper').write_text(log_source)
        (self.base / 'log-helper').chmod(0o755)
        self.script = self.base / 'ui'
        self.script.write_text(source.replace('"$TIMEOUT" 25','"$TIMEOUT" 2'))
        (self.base/'curl').write_text('#!/bin/sh\n[ ! -f ' + str(self.base/'fail-fetch') + ' ] || exit 28\nwhile [ "$1" != --output ]; do shift; done\nshift; printf "proxies: []\\n" > "$1"\n')
        (self.base/'curl').chmod(0o755)

    def run_command(self, action, *args):
        return subprocess.run(['busybox', 'ash', str(self.script), action, *args],
                              capture_output=True, text=True)

    def test_interleaved_uploads_use_their_own_content_and_revision(self):
        version = self.run_command('read-config-versioned').stdout.splitlines()[0]
        first_id, second_id = 'a' * 32, 'b' * 32
        first = self.upload.with_suffix('.yaml.' + first_id)
        second = self.upload.with_suffix('.yaml.' + second_id)
        first.write_text(f'# Mclash base-version: {version}\nvalid first config\n')
        second.write_text(f'# Mclash base-version: {version}\nvalid second config\n')
        self.assertEqual(self.run_command('validate').returncode, 0)
        result = self.run_command('save', first_id)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse(first.exists())
        self.assertTrue(second.exists())
        result = self.run_command('save', second_id)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('modified elsewhere', result.stderr)
        self.assertEqual(self.config.read_text(), 'valid first config\n')
        self.assertFalse(second.exists())

    def test_subscription_uses_private_runtime_proxy_config(self):
        fakebin = self.base / 'bin'
        fakebin.mkdir()
        parser = fakebin / 'jsonfilter'
        parser.write_text('''#!/usr/bin/python3
import json, sys
args = sys.argv[1:]
data = json.load(open(args[args.index('-i')+1]))
print(data.get(args[args.index('-e')+1].removeprefix('@.'), ''))
''')
        parser.chmod(0o755)
        source = self.script.read_text().replace('ACTION="$1"', 'service_active() { return 0; }\nrunning() { return 0; }\nACTION="$1"')
        source = source.replace('/tmp/mclash-subscription-proxy.XXXXXX', str(self.base / 'proxy.XXXXXX'))
        self.script.write_text(source)
        runtime = self.base / 'runtime'
        runtime.mkdir()
        (runtime / 'runtime.yaml').write_text('mixed-port: 17890\n')
        capture = self.base / 'curl-config'
        (self.base / 'curl').write_text('''#!/usr/bin/python3
import sys
from pathlib import Path
args = sys.argv[1:]
Path(%r).write_text(Path(args[args.index('--config')+1]).read_text())
Path(args[args.index('--output')+1]).write_text('proxies: []\\n')
''' % str(capture))
        def fetch(request):
            (self.base / 'url').write_text('https://example.org/sub')
            (self.base / 'request').write_text(json.dumps(request))
            return subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription'], capture_output=True, text=True,
                                  env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
        result = fetch({'proxy':'socks5h://127.0.0.1:17890','credentials':'fixture:p"a\\ss'})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('proxy = "socks5h://127.0.0.1:17890"', capture.read_text())
        self.assertIn('proxy-user = "fixture:p\\"a\\\\ss"', capture.read_text())
        self.assertNotIn('fixture', result.stdout+result.stderr)
        self.assertFalse(list(self.base.glob('proxy.*')))
        self.assertFalse((self.base / 'request').exists())
        result = fetch({'proxy':'http://evil.example:80','credentials':''})
        self.assertNotEqual(result.returncode, 0)
        result = fetch({})
        self.assertNotEqual(result.returncode, 0, 'active service must never silently fall back to direct')
        self.script.write_text(source.replace('service_active() { return 0; }','service_active() { return 1; }'))
        result = fetch({})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('noproxy = "*"', capture.read_text())

    @unittest.skipUnless(os.environ.get('MCLASH_TEST_CORE'), 'Set MCLASH_TEST_CORE for real proxy integration')
    def test_subscription_through_authenticated_core_and_redirects(self):
        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                if self.path == '/redirect':
                    self.send_response(302)
                    self.send_header('Location', '/subscription')
                    self.end_headers()
                else:
                    self.send_response(200)
                    self.send_header('subscription-userinfo', 'total=100')
                    self.end_headers()
                    self.wfile.write(b'proxies: []\n')
            def log_message(self, *args):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with socket.socket() as sock:
            sock.bind(('127.0.0.1', 0))
            port = sock.getsockname()[1]
        credential = 'fixture:p"a\\ss'
        runtime = self.base / 'runtime'
        runtime.mkdir()
        config = runtime / 'runtime.yaml'
        config.write_text('mixed-port: %s\nbind-address: 127.0.0.1\nauthentication: [%s]\nmode: rule\nproxies: []\nrules: ["MATCH,DIRECT"]\n' % (port, json.dumps(credential)))
        core = subprocess.Popen([os.environ['MCLASH_TEST_CORE'], '-d', str(runtime), '-f', str(config)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        def stop_core():
            if core.poll() is None:
                core.terminate()
                core.wait(timeout=10)
        self.addCleanup(stop_core)
        for _ in range(100):
            try:
                with socket.create_connection(('127.0.0.1', port), timeout=.1):
                    break
            except OSError:
                time.sleep(.05)
        else:
            self.fail('Test core did not listen')
        fakebin = self.base / 'bin'
        fakebin.mkdir()
        parser = fakebin / 'jsonfilter'
        parser.write_text('''#!/usr/bin/python3
import json, sys
a=sys.argv[1:]
print(json.load(open(a[a.index('-i')+1])).get(a[a.index('-e')+1][2:], ''))
''')
        parser.chmod(0o755)
        source = self.script.read_text().replace(str(self.base/'curl'), '/usr/bin/curl')
        source = source.replace('ACTION="$1"', 'service_active() { return 0; }\nrunning() { return 0; }\nACTION="$1"')
        self.script.write_text(source)
        for index, scheme in enumerate(['socks5h', 'http']):
            request_id = f'{index:032x}'
            upload = self.base / ('request.' + request_id)
            upload.write_text(json.dumps({'url': f'http://127.0.0.1:{server.server_port}/redirect',
                                          'proxy': f'{scheme}://127.0.0.1:{port}', 'credentials': credential}))
            result = subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription', request_id], capture_output=True, text=True,
                                    env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertFalse(upload.exists())
            self.assertIn('proxies: []', result.stdout)
            self.assertIn('total=100', result.stdout)
            self.assertNotIn('fixture', result.stderr)
        stop_core()
        (self.base / 'url').write_text('http://127.0.0.1:%s/subscription' % server.server_port)
        (self.base / 'request').write_text(json.dumps({'proxy': 'socks5h://127.0.0.1:%s' % port, 'credentials': credential}))
        result = subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription'], capture_output=True, text=True,
                                env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
        self.assertNotEqual(result.returncode, 0, 'Proxy failure must not fall back to direct')

    def test_subscription_usage_uses_final_headers_and_cleans_up(self):
        (self.base/'url').write_text('https://example.org/subscription')
        (self.base/'curl').write_text("""#!/bin/sh
while [ "$#" -gt 0 ]; do
 case "$1" in --dump-header) shift; headers="$1" ;; --output) shift; output="$1" ;; esac
 shift
done
printf 'HTTP/1.1 302 Found\\r\\nsubscription-userinfo: total=999\\r\\n\\r\\nHTTP/1.1 200 OK\\r\\nSubscription-Userinfo: upload=10; download=20; total=100; expire=1893456000\\r\\n\\r\\n' > "$headers"
printf 'proxies: []\\n' > "$output"
""")
        result = self.run_command('fetch-subscription')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout, '# Mclash subscription-usage: upload=10; download=20; total=100; expire=1893456000\nproxies: []\n')
        self.assertFalse(list(self.base.glob('headers.*')))
        self.assertFalse(list(self.base.glob('fetch.*')))

    def test_invalid_save_keeps_existing_config(self):
        self.upload.write_text('invalid profile with secret\n')
        result = self.run_command('save')
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid old config\n')
        self.assertNotIn('secret', result.stderr)
        self.assertFalse(self.upload.exists())
        self.assertFalse(self.lock.exists())
        self.assertEqual(list(self.base.glob('.config.*')), [])

    def test_valid_save_is_private_and_does_not_restart(self):
        self.upload.write_text('valid new config\n')
        self.assertEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid new config\n')
        self.assertEqual(self.config.stat().st_mode & 0o777, 0o600)
        self.assertFalse(self.calls.exists())

    def test_running_save_keeps_runtime_snapshot_and_does_not_restart(self):
        self.script.write_text(self.script.read_text().replace('ACTION="$1"',
            'service_active() { return 0; }\nrunning() { return 0; }\nACTION="$1"'))
        self.upload.write_text('valid pending config\n')
        result = self.run_command('save')
        self.assertEqual(result.returncode, 0, result.stderr)
        runtime = self.base / 'runtime/runtime.yaml'
        self.assertEqual(runtime.read_text(), 'valid old config\n')
        self.assertEqual(self.config.read_text(), 'valid pending config\n')
        self.assertEqual(self.run_command('read-runtime').stdout, 'valid old config\n')
        self.upload.write_text('valid second pending config\n')
        self.assertEqual(self.run_command('save').returncode, 0)
        self.assertEqual(runtime.read_text(), 'valid old config\n')
        self.assertFalse(self.calls.exists())
        self.assertFalse((self.base / 'config.lock').exists())

    def test_starting_marker_and_snapshot_lock_block_saves(self):
        state = self.base / 'runtime'
        state.mkdir()
        (state / 'starting').write_text(str(int(time.time())))
        self.upload.write_text('valid pending\n')
        result = self.run_command('save')
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid old config\n')
        self.assertFalse((self.base / 'config.lock').exists())

    def test_snapshot_creation_lock_prevents_concurrent_save(self):
        guard = self.base / 'config.lock'
        guard.mkdir()
        stamp = Path(f'/proc/{os.getpid()}/stat').read_text().split()[21]
        (guard / 'owner').write_text(f'{os.getpid()} {stamp} config-start\n')
        self.upload.write_text('valid pending\n')
        result = self.run_command('save')
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Configuration operation is in progress', result.stderr)
        self.assertEqual(self.config.read_text(), 'valid old config\n')
        self.assertTrue(guard.exists())
        self.assertFalse(self.lock.exists())

    def test_domain_resolution_uses_running_controller_and_marks_active_sessions(self):
        resolver = self.base / 'resolver'
        resolver.write_text('''#!/bin/sh
printf '%s|%s' "$MCLASH_DNS_ACTIVE" "$MCLASH_DNS_HOST"
''')
        resolver.chmod(0o755)
        ip = self.base / 'ip'
        ip.write_text('#!/bin/sh\nprintf "1: lo inet 127.0.0.1/8 scope host lo\\n"\n')
        ip.chmod(0o755)
        source = self.script.read_text().replace('/usr/libexec/mclash-resolve', str(resolver)).replace('/sbin/ip', str(ip))
        self.script.write_text(source.replace('ACTION="$1"', 'service_active() { return 1; }\nACTION="$1"'))
        self.assertEqual(self.run_command('resolve-domains').stdout, '0|')
        runtime = self.base / 'runtime'
        runtime.mkdir()
        (runtime / 'runtime.yaml').write_text('external-controller: 127.0.0.1:9097\n')
        self.config.write_text('external-controller: 192.0.2.1:9999\n')
        self.script.write_text(source.replace('ACTION="$1"', 'service_active() { return 0; }\nACTION="$1"'))
        result = self.run_command('resolve-domains')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout, '1|127.0.0.1')
        (runtime / 'runtime.yaml').write_text('external-controller: 192.0.2.2:9097\n')
        self.assertEqual(self.run_command('resolve-domains').stdout, '1|', 'nonlocal controllers cannot trigger public HTTP requests')

    def test_restart_with_invalid_config_does_not_stop_service(self):
        self.config.write_text('bad\n')
        self.assertNotEqual(self.run_command('restart').returncode, 0)
        self.assertFalse(self.calls.exists())

    def test_missing_core_preserves_config(self):
        (self.base/'mihomo').unlink()
        self.upload.write_text('valid profile\n')
        self.assertNotEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid old config\n')

    def test_profile_above_old_limit_can_be_saved(self):
        profile = 'valid' + 'x' * 1048576
        self.upload.write_text(profile)
        self.assertEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), profile)

    def test_large_profile_and_symlink_rejected(self):
        self.upload.write_text('valid' + 'x' * 8388608)
        self.assertNotEqual(self.run_command('save').returncode, 0)
        self.upload.symlink_to(self.config)
        self.assertNotEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid old config\n')

    def test_versioned_save_rejects_stale_overwrite(self):
        first_read = self.run_command('read-config-versioned')
        self.assertEqual(first_read.returncode, 0, first_read.stderr)
        v1, body1 = first_read.stdout.split('\n', 1)
        self.assertEqual(len(v1), 64)
        self.assertEqual(body1, 'valid old config\n')
        # Page 1 saves from v1 -> succeeds and advances version to v2.
        self.upload.write_text(f'# Mclash base-version: {v1}\nvalid page1 config\n')
        res1 = self.run_command('save')
        self.assertEqual(res1.returncode, 0, res1.stderr)
        self.assertEqual(self.config.read_text(), 'valid page1 config\n')
        # Page 2 tries to save stale v1 -> rejected, page 1 preserved!
        self.upload.write_text(f'# Mclash base-version: {v1}\nvalid page2 stale\n')
        res2 = self.run_command('save')
        self.assertNotEqual(res2.returncode, 0)
        self.assertIn('modified elsewhere', res2.stderr)
        self.assertEqual(self.config.read_text(), 'valid page1 config\n')
        # Invalid version format rejected.
        self.upload.write_text('# Mclash base-version: bad!\nvalid bad\n')
        res_bad = self.run_command('save')
        self.assertNotEqual(res_bad.returncode, 0)
        self.assertIn('Invalid configuration version', res_bad.stderr)
        self.assertEqual(self.config.read_text(), 'valid page1 config\n')
        # Re-read v2 and save -> succeeds.
        v2 = self.run_command('read-config-versioned').stdout.split('\n', 1)[0]
        self.assertNotEqual(v1, v2)
        self.upload.write_text(f'# Mclash base-version: {v2}\nvalid page2 fresh\n')
        self.assertEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid page2 fresh\n')

    def test_operation_cleanup_isolation(self):
        # Reproduce: upload A -> validate -> save A.
        self.upload.write_text('valid uploaded A\n')
        req = self.base / 'request'
        url = self.base / 'url'
        dom = self.base / 'domains.request.json'
        req.write_text('{"op":"proxies"}')
        url.write_text('https://example.org/sub')
        dom.write_text('{"domains":[]}')
        # validate must not remove upload A or any other operation's request files.
        val = self.run_command('validate')
        self.assertEqual(val.returncode, 0, val.stderr)
        self.assertTrue(self.upload.exists())
        self.assertTrue(req.exists())
        self.assertTrue(url.exists())
        self.assertTrue(dom.exists())
        # save A must consume only upload A and leave req/url/dom intact.
        saved = self.run_command('save')
        self.assertEqual(saved.returncode, 0, saved.stderr)
        self.assertEqual(self.config.read_text(), 'valid uploaded A\n')
        self.assertFalse(self.upload.exists())
        self.assertTrue(req.exists())
        self.assertTrue(url.exists())
        self.assertTrue(dom.exists())
        # resolve-domains must leave upload and url intact.
        self.upload.write_text('valid uploaded B\n')
        resolver = self.base / 'noop-resolve'
        resolver.write_text('#!/bin/sh\nprintf "{}"\n')
        resolver.chmod(0o755)
        orig = self.script.read_text()
        self.script.write_text(orig.replace('/usr/libexec/mclash-resolve', str(resolver)))
        self.assertEqual(self.run_command('resolve-domains').returncode, 0)
        self.assertTrue(self.upload.exists())
        self.assertTrue(url.exists())
        self.assertFalse(dom.exists())
        self.script.write_text(orig)
        # Failed fetch-subscription must not delete upload B.
        (self.base / 'fail-fetch').write_text('1')
        self.assertNotEqual(self.run_command('fetch-subscription').returncode, 0)
        (self.base / 'fail-fetch').unlink()
        self.assertTrue(self.upload.exists())
        # Retry save B succeeds cleanly.
        self.assertEqual(self.run_command('save').returncode, 0)
        self.assertEqual(self.config.read_text(), 'valid uploaded B\n')
        self.assertFalse(self.upload.exists())

    @unittest.skipUnless(os.environ.get('MCLASH_TEST_CORE'), 'Set MCLASH_TEST_CORE for real proxy integration')
    def test_subscription_uses_non_default_loopback_bind_address(self):
        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                self.send_response(200)
                self.send_header('subscription-userinfo', 'total=200')
                self.end_headers()
                self.wfile.write(b'proxies: []\n')
            def log_message(self, *args):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with socket.socket() as sock:
            sock.bind(('127.0.0.2', 0))
            port = sock.getsockname()[1]
        credential = 'subuser:p"a\\ss'
        runtime = self.base / 'runtime'
        runtime.mkdir(exist_ok=True)
        config = runtime / 'runtime.yaml'
        config.write_text('mixed-port: %s\nbind-address: 127.0.0.2\nallow-lan: true\nauthentication: [%s]\nmode: rule\nproxies: []\nrules: ["MATCH,DIRECT"]\n' % (port, json.dumps(credential)))
        core = subprocess.Popen([os.environ['MCLASH_TEST_CORE'], '-d', str(runtime), '-f', str(config)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        def stop_core():
            if core.poll() is None:
                core.terminate()
                core.wait(timeout=10)
        self.addCleanup(stop_core)
        for _ in range(100):
            try:
                with socket.create_connection(('127.0.0.2', port), timeout=.1):
                    break
            except OSError:
                time.sleep(.05)
        else:
            self.fail('Test core did not listen on 127.0.0.2')
        fakebin = self.base / 'bin2'
        fakebin.mkdir()
        parser = fakebin / 'jsonfilter'
        parser.write_text('''#!/usr/bin/python3
import json, sys
a=sys.argv[1:]
print(json.load(open(a[a.index('-i')+1])).get(a[a.index('-e')+1][2:], ''))
''')
        parser.chmod(0o755)
        source = self.script.read_text().replace(str(self.base/'curl'), '/usr/bin/curl')
        source = source.replace('ACTION="$1"', 'service_active() { return 0; }\nrunning() { return 0; }\nACTION="$1"')
        self.script.write_text(source)
        for scheme in ['socks5h', 'http']:
            (self.base / 'url').write_text('http://127.0.0.1:%s/sub' % server.server_port)
            (self.base / 'request').write_text(json.dumps({'proxy': '%s://127.0.0.2:%s' % (scheme, port), 'credentials': credential}))
            res = subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription'], capture_output=True, text=True,
                                 env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertIn('proxies: []', res.stdout)
            self.assertIn('total=200', res.stdout)
        # Non-local proxy endpoints remain rejected.
        (self.base / 'url').write_text('http://127.0.0.1:%s/sub' % server.server_port)
        (self.base / 'request').write_text(json.dumps({'proxy': 'http://198.51.100.1:%s' % port, 'credentials': credential}))
        bad = subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription'], capture_output=True, text=True,
                             env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
        self.assertNotEqual(bad.returncode, 0)
        # Stopped core must not silently fall back to direct.
        stop_core()
        (self.base / 'url').write_text('http://127.0.0.1:%s/sub' % server.server_port)
        (self.base / 'request').write_text(json.dumps({'proxy': 'socks5h://127.0.0.2:%s' % port, 'credentials': credential}))
        down = subprocess.run(['busybox', 'ash', str(self.script), 'fetch-subscription'], capture_output=True, text=True,
                              env=dict(os.environ, PATH=str(fakebin)+':'+os.environ['PATH']))
        self.assertNotEqual(down.returncode, 0)

    def test_logs_only_include_this_service(self):
        directory = self.base / 'logs'; directory.mkdir()
        (directory / 'mihomo.log').write_text('core started\n')
        (directory / 'other-plugin.log').write_text('private other plugin\n')
        self.assertEqual(self.run_command('logs').stdout, 'core started\n')
        self.assertEqual(self.run_command('clear-logs').returncode, 0)
        self.assertEqual(self.run_command('logs').stdout, '')
        self.assertEqual((directory / 'other-plugin.log').read_text(), 'private other plugin\n')
        for kind in ['service', 'update']:
            path = directory / ('mclash.log' if kind == 'service' else 'mclash-update.log')
            path.write_text(f'{kind} event\n')
            self.assertEqual(self.run_command(f'{kind}-logs').stdout, f'{kind} event\n')
            self.assertEqual(self.run_command(f'clear-{kind}-logs').returncode, 0)
            self.assertEqual(path.read_text(), '')
            self.assertEqual((directory / 'other-plugin.log').read_text(), 'private other plugin\n')

    def test_busybox_core_symlink_is_rejected(self):
        core = self.base / 'mihomo'
        core.unlink()
        core.symlink_to('/bin/busybox')
        result = self.run_command('validate')
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('core is missing or cannot run', result.stderr)

    def test_save_rejected_while_service_is_starting(self):
        fakebin = self.base / 'bin'
        fakebin.mkdir()
        for name, body in {
            'ubus': 'printf \'%s\\n\' \'{"mclash":{"instances":{"main":{"running":true}}}}\'\n',
            'jsonfilter': 'cat >/dev/null; printf \'true\\n\'\n',
        }.items():
            executable = fakebin / name
            executable.write_text('#!/bin/sh\n' + body)
            executable.chmod(0o755)
        self.upload.write_text('valid replacement\n')
        result = subprocess.run(['busybox', 'ash', str(self.script), 'save'], capture_output=True, text=True,
                                env=dict(os.environ, PATH=str(fakebin) + ':' + os.environ['PATH']))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Service is starting or exiting', result.stderr)
        self.assertEqual(self.config.read_text(), 'valid old config\n')
        self.assertFalse(self.upload.exists())

    def test_subscription_failure_releases_lock_and_allows_retry(self):
        (self.base/'url').write_text('https://example.org/test')
        (self.base/'fail-fetch').touch()
        self.assertNotEqual(self.run_command('fetch-subscription').returncode,0)
        self.assertFalse(self.lock.exists()); self.assertFalse(list(self.base.glob('fetch.*')))
        (self.base/'fail-fetch').unlink(); (self.base/'url').write_text('https://example.org/retry')
        self.assertEqual(self.run_command('fetch-subscription').returncode,0)
        self.assertFalse(self.lock.exists())

    def test_subscription_and_validation_without_system_timeout(self):
        fakebin = self.base / 'minimal-bin'
        fakebin.mkdir()
        for name in ['sleep', 'mkdir', 'rmdir', 'date', 'stat', 'cat', 'wc', 'tr', 'mktemp', 'rm', 'mv', 'awk', 'grep', 'head', 'sed']:
            (fakebin / name).symlink_to('/usr/bin/busybox')
        (fakebin / 'flock').symlink_to(shutil.which('flock'))
        env = dict(os.environ, PATH=str(fakebin))
        missing = subprocess.run(['/bin/sh', '-c', 'command -v timeout'], env=env,
                                 capture_output=True, text=True)
        self.assertNotEqual(missing.returncode, 0)
        (self.base / 'url').write_text('https://example.org/test')
        for action in ['fetch-subscription', 'validate']:
            result = subprocess.run(['/bin/sh', str(self.script), action], env=env,
                                    capture_output=True, text=True, timeout=5)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertNotIn('not found', result.stderr)
        self.assertEqual(result.stdout, 'Configuration validation passed\n')

    def test_abandoned_lock_recovers(self):
        self.lock.mkdir(); (self.lock/'owner').write_text('99999999 0 fetch-subscription\n')
        self.lock.with_suffix('.lock.recover').mkdir()
        (self.base/'url').write_text('https://example.org/test')
        self.assertEqual(self.run_command('fetch-subscription').returncode,0)
        self.assertFalse(self.lock.exists())

    def test_recovery_guard_releases_on_process_exit(self):
        self.lock.mkdir()
        (self.lock / 'owner').write_text('99999999 0 save\n')
        guard = Path(str(self.lock) + '.guard')
        holder = subprocess.Popen(
            ['flock', str(guard), 'sh', '-c', 'echo ready; exec sleep 30'],
            stdout=subprocess.PIPE, text=True, start_new_session=True)
        self.addCleanup(holder.stdout.close)
        try:
            self.assertEqual(holder.stdout.readline(), 'ready\n')
            self.assertNotEqual(self.run_command('disable').returncode, 0)
        finally:
            os.killpg(holder.pid, 9)
            holder.wait(timeout=5)
        result = self.run_command('disable')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse(self.lock.exists())

    def test_ownerless_lock_recovers_without_stat(self):
        self.lock.mkdir()
        fakebin = self.base / 'no-stat'
        fakebin.mkdir()
        stat = fakebin / 'stat'
        stat.write_text('#!/bin/sh\nexit 127\n')
        stat.chmod(0o755)
        env = dict(os.environ, PATH=str(fakebin) + ':' + os.environ['PATH'])
        def disable():
            return subprocess.run(['busybox', 'ash', str(self.script), 'disable'], env=env,
                                  capture_output=True, text=True, timeout=5)
        self.assertNotEqual(disable().returncode, 0)
        self.assertFalse(self.calls.exists())
        (self.lock / 'orphan-since').write_text(str(int(time.time()) - 11) + '\n')
        result = disable()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.calls.read_text(), 'disable\n')
        self.assertFalse(self.lock.exists())

    def test_cancel_download_terminates_and_releases_lock(self):
        (self.base/'url').write_text('https://example.org/test')
        (self.base/'curl').write_text('#!/bin/sh\nprintf "%s" "$$" > ' + str(self.base/'curl.pid') + '\nexec sleep 20\n')
        process=subprocess.Popen(['busybox','ash',str(self.script),'fetch-subscription'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
        self.addCleanup(lambda: process.kill() if process.poll() is None else None)
        for _ in range(100):
            if (self.base/'curl.pid').exists(): break
            time.sleep(.01)
        self.assertTrue((self.base/'curl.pid').exists())
        self.assertEqual(self.run_command('cancel-fetch').returncode,0)
        process.communicate(timeout=5)
        self.assertFalse(self.lock.exists()); self.assertFalse(list(self.base.glob('fetch.*')))
        self.assertFalse(Path('/proc/'+(self.base/'curl.pid').read_text()).exists())

    def test_cancel_without_download_does_not_emit_shell_errors(self):
        result = self.run_command('cancel-fetch')
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout, 'No subscription fetch is in progress\n')
        self.assertEqual(result.stderr, '')

    def test_subscription_hard_timeout_releases_lock(self):
        (self.base/'url').write_text('https://example.org/test')
        (self.base/'curl').write_text('#!/bin/sh\nexec sleep 20\n')
        result=self.run_command('fetch-subscription')
        self.assertNotEqual(result.returncode,0); self.assertFalse(self.lock.exists())
        self.assertFalse(list(self.base.glob('fetch.*')))

    def test_stop_waits_until_service_is_inactive(self):
        fakebin = self.base / 'stop-bin'; fakebin.mkdir(); counter = self.base / 'status-count'
        (fakebin / 'ubus').write_text('#!/bin/sh\ncount=$(cat "' + str(counter) + '" 2>/dev/null || echo 0)\ncount=$((count + 1))\nprintf "%s" "$count" > "' + str(counter) + '"\nif [ "$count" -lt 3 ]; then echo \'{"mclash":{"instances":{"main":{"running":true}}}}\'; else echo \'{}\'; fi\n')
        (fakebin / 'jsonfilter').write_text('#!/bin/sh\ndata=$(cat)\ncase "$data" in *\'"running":true\'*) echo true ;; esac\n')
        for executable in [fakebin / 'ubus', fakebin / 'jsonfilter']: executable.chmod(0o755)
        result = subprocess.run(['busybox','ash',str(self.script),'stop'],capture_output=True,text=True,timeout=5,
                                env=dict(os.environ,PATH=str(fakebin)+':'+os.environ['PATH']))
        self.assertEqual(result.returncode,0,result.stderr);self.assertEqual(result.stdout,'Operation completed\n')
        self.assertGreaterEqual(int(counter.read_text()),3);self.assertEqual(self.calls.read_text(),'stop\n')

    def test_stop_and_restart_report_init_cleanup_failure(self):
        message = 'Stop failed: capture or controller cleanup is incomplete'
        (self.base / 'init').write_text(f'#!/bin/sh\necho "{message}" >&2\nexit 1\n')
        for action in ('stop', 'restart'):
            with self.subTest(action=action):
                result = self.run_command(action)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(result.stdout, '')
                self.assertEqual(result.stderr.strip(), message)

    def test_lock_and_unknown_commands(self):
        self.lock.mkdir()
        self.assertNotEqual(self.run_command('stop').returncode, 0)
        self.assertTrue(self.lock.exists())
        self.assertFalse(self.calls.exists())
        self.assertNotEqual(self.run_command('stop; touch /tmp/unwanted').returncode, 0)


if __name__ == '__main__':
    unittest.main()
