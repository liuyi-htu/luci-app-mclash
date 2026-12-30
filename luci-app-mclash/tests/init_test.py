#!/usr/bin/env python3
"""Exercise init validation without a usable system timeout command."""
from pathlib import Path
import os
import subprocess
import tempfile
import time
import unittest

ROOT = Path(__file__).resolve().parents[1]


class InitTest(unittest.TestCase):
    def test_defaults_enable_boot_and_retry_failures(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            for directory in ['etc/mclash', 'etc/init.d', 'usr/libexec', 'var/log', 'tmp']:
                (base / directory).mkdir(parents=True)
            config = base / 'etc/mclash/config.yaml'
            config.write_text('external-controller: 127.0.0.1:9090\n')
            helper = base / 'usr/libexec/mclash-config-language'
            helper.write_text('#!/bin/sh\ncat "$1"\n')
            helper.chmod(0o755)
            service = base / 'etc/init.d/mclash'
            actions = base / 'actions'
            service.write_text(f'#!/bin/sh\nprintf "%s\\n" "$*" >> "{actions}"\nexit "${{ENABLE_RESULT:-0}}"\n')
            service.chmod(0o755)
            source = (ROOT / 'root/etc/uci-defaults/99-luci-app-mclash').read_text()
            for prefix in ['/tmp/', '/etc/', '/usr/libexec/', '/var/log/']:
                source = source.replace(prefix, str(base) + prefix)
            script = base / 'defaults'
            script.write_text(source)
            cache = base / 'tmp/luci-indexcache'
            cache.touch()
            result = subprocess.run(['busybox', 'ash', str(script)],
                                    env=dict(os.environ, ENABLE_RESULT='1'), capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertTrue(cache.exists())
            # Successful first boot and repeated installation both enable only;
            # package setup must not start a proxy before the user configures it.
            for _ in range(2):
                result = subprocess.run(['busybox', 'ash', str(script)],
                                        env=dict(os.environ, ENABLE_RESULT='0'), capture_output=True)
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertFalse(cache.exists())
            self.assertEqual(actions.read_text().splitlines(), ['enable'] * 3)
            self.assertIn('external-controller: 0.0.0.0:9090', config.read_text())

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = Path(self.tmp.name)
        self.config = self.base / 'config.yaml'
        self.config.write_text('valid\n')
        core = self.base / 'mihomo'
        core.write_text('#!/bin/sh\nwhile [ "$1" != -f ]; do shift; done\nshift\ngrep -q valid "$1"\n')
        core.chmod(0o755)
        log = self.base / 'log'
        self.log_file = self.base / 'service.log'
        log.write_text(f'#!/bin/sh\nprintf "%s\\n" "$*" >> "{self.log_file}"\nexit 0\n')
        log.chmod(0o755)
        fake_init = self.base / 'fake-init'
        self.boot_starts = self.base / 'boot-starts'
        fake_init.write_text(f'#!/bin/sh\nprintf "%s\\n" "$*" >> "{self.boot_starts}"\nexit 0\n')
        fake_init.chmod(0o755)
        fakebin = self.base / 'bin'
        fakebin.mkdir()
        for name in ['timeout', 'logger', 'jsonfilter']:
            path = fakebin / name
            if name == 'timeout':
                path.write_text('#!/bin/sh\nexit 127\n')
            elif name == 'jsonfilter':
                path.write_text('#!/usr/bin/python3\nimport json,sys\nfield=sys.argv[sys.argv.index("-e")+1].lstrip("@.")\ntry:\n data=json.load(sys.stdin)\n v=data.get(field)\n if v is not None: print(v)\nexcept Exception:\n pass\n')
            else:
                path.write_text('#!/bin/sh\nexit 0\n')
            path.chmod(0o755)
        self.env = dict(os.environ, PATH=str(fakebin) + ':' + os.environ['PATH'])
        lock_helper = self.base / 'lock-helper'
        lock_helper.write_text((ROOT / 'root/usr/libexec/mclash-lock').read_text().replace('/var/lock', str(self.base / 'locks')))
        source = (ROOT / 'root/etc/init.d/mclash').read_text()
        for old, new in {
            '/var/run/mclash': str(self.base/'runtime'), '/var/lock': str(self.base/'locks'), '/usr/libexec/mclash-lock': str(lock_helper),
            '/usr/bin/mihomo': str(core),
            '/usr/libexec/mclash-timeout': str(ROOT / 'root/usr/libexec/mclash-timeout'),
            '/usr/libexec/mclash-log': str(log),
            '/usr/libexec/mclash-network': 'true',
            '/usr/libexec/mclash-dashboard': 'true',
            '/usr/libexec/mclash-config-language': 'cat',
            '/etc/init.d/mclash': str(fake_init),
            '/etc/mclash': str(self.base),
        }.items():
            source = source.replace(old, new)
        self.script = self.base / 'init'
        self.script.write_text(source)

    def run_action(self, action):
        return subprocess.run(['busybox', 'ash', '-c', '''
. "$1"
procd_open_instance() { echo instance; }
procd_set_param() { :; }
procd_close_instance() { :; }
stop() { echo stop; }
start() { echo start; }
"$2"
''', 'test', str(self.script), action], env=self.env, capture_output=True, text=True, timeout=5)

    def test_start_works_without_system_timeout(self):
        result = self.run_action('start_service')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('instance', result.stdout)
        self.assertEqual((self.base/'runtime/runtime.yaml').read_text(),self.config.read_text())
        self.config.write_text('valid pending\n')
        self.assertNotEqual((self.base/'runtime/runtime.yaml').read_text(),self.config.read_text())

    def test_invalid_config_never_starts(self):
        self.config.write_text('broken\n')
        result = self.run_action('start_service')
        self.assertNotEqual(result.returncode, 0)
        self.assertNotIn('instance', result.stdout)

    def test_rollback_starts_from_previous_snapshot(self):
        previous = self.base / 'previous-runtime.yaml'
        previous.write_text('valid previous runtime\n')
        self.config.write_text('broken pending configuration\n')
        self.env['MCLASH_ROLLBACK_PROFILE'] = str(previous)
        result = self.run_action('start_service')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('instance', result.stdout)
        self.assertEqual((self.base / 'runtime/runtime.yaml').read_bytes(), previous.read_bytes())
        self.assertEqual(self.config.read_text(), 'broken pending configuration\n')

    def test_reload_validates_before_restart(self):
        result = self.run_action('reload_service')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.splitlines(), ['stop', 'start'])
        self.config.write_text('broken\n')
        result = self.run_action('reload_service')
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(result.stdout, '')

    def test_boot_without_delay_starts_immediately(self):
        result = self.run_action('boot')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip(), 'start')
        self.assertFalse(self.boot_starts.exists())

    def test_boot_delay_logs_and_starts_after_wait(self):
        self.config.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":1}\nvalid\n')
        started = time.monotonic()
        result = self.run_action('boot')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertLess(time.monotonic() - started, 0.5)
        self.assertEqual(result.stdout.strip(), '')
        deadline = time.monotonic() + 3.0
        while not self.boot_starts.exists() and time.monotonic() < deadline:
            time.sleep(0.05)
        self.assertTrue(self.boot_starts.exists())
        self.assertEqual(self.boot_starts.read_text().strip(), 'start')
        self.assertIn('Boot delay enabled: waiting 1s before starting', self.log_file.read_text())
        self.assertFalse((self.base / 'runtime/boot-delay.pid').exists())

    def test_stop_cancels_pending_boot_delay(self):
        self.config.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":30}\nvalid\n')
        result = self.run_action('boot')
        self.assertEqual(result.returncode, 0, result.stderr)
        pid_file = self.base / 'runtime/boot-delay.pid'
        self.assertTrue(pid_file.exists())
        result = self.run_action('stop_service')
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse(pid_file.exists())
        time.sleep(0.3)
        self.assertFalse(self.boot_starts.exists())

    def test_stop_wins_race_after_delay_before_start(self):
        # Pause the worker right after sleep completes and before acquiring boot-worker lock.
        # Even if TERM is ignored and the worker survives, stop_service clears boot-delay.pid
        # under the lock so the worker exits without starting the service.
        ready = self.base / 'worker-ready'
        gate = self.base / 'stop-done'
        lock_wrapper = self.base / 'lock-race'
        real_lock = self.base / 'lock-helper'
        real_lock_text = (self.base / 'lock-helper').read_text().replace('mclash_lock_acquire()', '_real_mclash_lock_acquire()')
        lock_wrapper.write_text(real_lock_text + f'''
mclash_lock_acquire() {{
    if [ "${{1:-}}" = boot-worker ]; then
        trap '' TERM
        : > "{ready}"
        while [ ! -e "{gate}" ]; do sleep 0.05; done
    fi
    _real_mclash_lock_acquire "$@"
}}
''')
        script = self.base / 'init-race'
        script.write_text(self.script.read_text().replace(str(real_lock), str(lock_wrapper)))
        fake_sleep = self.base / 'bin/sleep'
        fake_sleep.write_text('#!/bin/sh\nif [ "$1" = 1 ]; then exit 0; fi\nexec /bin/sleep "$@"\n')
        fake_sleep.chmod(0o755)
        self.config.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":1}\nvalid\n')
        result = subprocess.run(['busybox', 'ash', '-c', '''
. "$1"
procd_open_instance() { :; }
procd_set_param() { :; }
procd_close_instance() { :; }
boot
''', 'test', str(script)], env=self.env, capture_output=True, text=True, timeout=5)
        self.assertEqual(result.returncode, 0, result.stderr)
        worker_pid = int((self.base / 'runtime/boot-delay.pid').read_text().strip())
        deadline = time.monotonic() + 3.0
        while not ready.exists() and time.monotonic() < deadline:
            time.sleep(0.02)
        self.assertTrue(ready.exists(), 'worker did not reach pre-start critical section')
        stop_result = subprocess.run(['busybox', 'ash', '-c', '. "$1"\nstop_service\n', 'test', str(script)],
                                     env=self.env, capture_output=True, text=True, timeout=5)
        self.assertEqual(stop_result.returncode, 0, stop_result.stderr)
        self.assertFalse((self.base / 'runtime/boot-delay.pid').exists())
        gate.touch()
        deadline = time.monotonic() + 3.0
        while time.monotonic() < deadline:
            try:
                os.kill(worker_pid, 0)
            except ProcessLookupError:
                break
            time.sleep(0.02)
        self.assertFalse(self.boot_starts.exists(), 'service started after stop completed')

    def _setup_sdk_procd_sandbox(self, ubus_body=None, lock_wrapper=None):
        sdk = ROOT.parent / '.build-cache/sdk-x86_64'
        rc_common = sdk / 'feeds/base/package/base-files/files/etc/rc.common'
        procd_sh = sdk / 'feeds/base/package/system/procd/files/procd.sh'
        if not rc_common.exists() or not procd_sh.exists():
            self.skipTest('SDK rc.common/procd.sh not available')
        inst = self.base / 'inst'
        for d in ['lib/functions', 'usr/share/libubox', 'etc/init.d', 'etc/rc.d', 'etc/mclash', 'var/lock', 'var/run/mclash', 'usr/libexec', 'bin']:
            (inst / d).mkdir(parents=True, exist_ok=True)
        (inst / 'lib/functions.sh').write_text('''
list_contains() { local list="$1" val="$2" item; for item in $(eval "echo \\$$list"); do [ "$item" = "$val" ] && return 0; done; return 1; }
let() { local var="${1%%=*}" rhs="${1#*=}"; rhs="${rhs# }"; var="${var% }"; eval "$var=$(( ${rhs} ))"; }
uci_get() { return 1; }
''')
        (inst / 'lib/functions/service.sh').write_text(':\n')
        (inst / 'lib/functions/procd.sh').write_text(procd_sh.read_text())
        (inst / 'usr/share/libubox/jshn.sh').write_text('''
_JSHN_OPS=""
json_set_namespace() { :; }
json_init() { _JSHN_OPS=""; }
json_cleanup() { _JSHN_OPS=""; }
json_add_string() { _JSHN_OPS="${_JSHN_OPS}$1=$2;"; }
json_add_int() { :; }
json_add_boolean() { :; }
json_select() { :; }
json_get_values() { :; }
json_add_object() { :; }
json_close_object() { :; }
json_add_array() { :; }
json_close_array() { :; }
json_dump() { printf '%s' "$_JSHN_OPS"; }
''')
        ubus_log = inst / 'ubus.log'
        ubus = inst / 'bin/ubus'
        ubus.write_text(ubus_body or f'#!/bin/sh\nprintf "%s\\n" "$*" >> "{ubus_log}"\nexit 0\n')
        ubus.chmod(0o755)
        rc_path = inst / 'rc.common'
        rc_path.write_text(rc_common.read_text())
        rc_path.chmod(0o755)
        cfg = inst / 'etc/mclash/config.yaml'
        cfg.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":30}\nvalid\n')
        core = inst / 'mihomo'
        core.write_text('#!/bin/sh\nexit 0\n')
        core.chmod(0o755)
        log = inst / 'usr/libexec/mclash-log'
        log.write_text('#!/bin/sh\nexit 0\n')
        log.chmod(0o755)
        for name in ('mclash-network', 'mclash-dashboard'):
            helper = inst / 'usr/libexec' / name
            helper.write_text('#!/bin/sh\nexit 0\n')
            helper.chmod(0o755)
        lock_helper = inst / 'usr/libexec/mclash-lock'
        lock_text = (ROOT / 'root/usr/libexec/mclash-lock').read_text().replace('/var/lock', str(inst / 'var/lock'))
        lock_helper.write_text(lock_wrapper(lock_text) if lock_wrapper else lock_text)
        init_src = (ROOT / 'root/etc/init.d/mclash').read_text()
        replacements = {
            '#!/bin/sh /etc/rc.common': f'#!/bin/sh {rc_path}',
            '${IPKG_INSTROOT:-}/var/lock': '__MCLASH_PROCD_LOCK_DIR__',
            '/var/run/mclash': str(inst / 'var/run/mclash'),
            '/var/lock': str(inst / 'var/lock'),
            '/usr/libexec/mclash-lock': str(lock_helper),
            '/usr/bin/mihomo': str(core),
            '/usr/libexec/mclash-timeout': str(ROOT / 'root/usr/libexec/mclash-timeout'),
            '/usr/libexec/mclash-log': str(log),
            '/usr/libexec/mclash-network': str(inst / 'usr/libexec/mclash-network'),
            '/usr/libexec/mclash-dashboard': str(inst / 'usr/libexec/mclash-dashboard'),
            '/usr/libexec/mclash-config-language': 'cat',
            '/etc/init.d/mclash': str(inst / 'etc/init.d/mclash'),
            '/etc/mclash': str(inst / 'etc/mclash'),
        }
        for old, new in replacements.items():
            init_src = init_src.replace(old, new)
        init_src = init_src.replace('__MCLASH_PROCD_LOCK_DIR__', str(inst / 'var/lock'))
        init_path = inst / 'etc/init.d/mclash'
        init_path.write_text(init_src)
        init_path.chmod(0o755)
        boot_link = inst / 'etc/rc.d/S99mclash'
        boot_link.symlink_to('../init.d/mclash')
        env = dict(os.environ, IPKG_INSTROOT=str(inst), PATH=f'{inst / "bin"}:{self.base / "bin"}:{os.environ["PATH"]}')
        return inst, rc_path, init_path, boot_link, cfg, ubus_log, env

    def _run_sdk_rc(self, rc_path, script_path, action, env, timeout=5):
        return subprocess.run(['busybox', 'ash', str(rc_path), str(script_path), action],
                              env=env, capture_output=True, text=True, timeout=timeout)

    def test_sdk_procd_stop_during_boot_delay_returns_promptly(self):
        inst, rc_path, init_path, boot_link, cfg, ubus_log, env = self._setup_sdk_procd_sandbox()
        started = time.monotonic()
        res = self._run_sdk_rc(rc_path, boot_link, 'boot', env)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertLess(time.monotonic() - started, 1.0)
        pid_file = inst / 'var/run/mclash/boot-delay.pid'
        self.assertTrue(pid_file.exists())
        worker_pid = int(pid_file.read_text().strip())
        stop_started = time.monotonic()
        res = self._run_sdk_rc(rc_path, init_path, 'stop', env, timeout=5)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertLess(time.monotonic() - stop_started, 2.0, 'stop must not block on inherited procd lock fd 1000')
        self.assertFalse(pid_file.exists())
        time.sleep(0.3)
        self.assertFalse(ubus_log.exists() and 'service set' in ubus_log.read_text(), 'service must not start after stop')
        try:
            os.kill(worker_pid, 0)
            self.fail('boot delay worker should have exited after stop')
        except ProcessLookupError:
            pass

    def test_sdk_procd_stop_when_delay_expires_prevents_start(self):
        ready = self.base / 'sdk-worker-ready'
        gate = self.base / 'sdk-stop-done'
        inst, rc_path, init_path, boot_link, cfg, ubus_log, env = self._setup_sdk_procd_sandbox()
        cfg.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":1}\nvalid\n')
        # Inject a deterministic pause in the sandboxed init copy right after wait "$sleep_pid"
        # and before acquiring procd_lock (fd 1000), ignoring TERM to prove lock + pid check prevents start.
        patched = init_path.read_text().replace(
            'flock 1000 || exit 0',
            f'trap "" TERM; : > "{ready}"; while [ ! -e "{gate}" ]; do /bin/sleep 0.05; done; flock 1000 || exit 0',
        )
        self.assertIn(str(ready), patched)
        init_path.write_text(patched)
        res = self._run_sdk_rc(rc_path, boot_link, 'boot', env)
        self.assertEqual(res.returncode, 0, res.stderr)
        worker_pid = int((inst / 'var/run/mclash/boot-delay.pid').read_text().strip())
        deadline = time.monotonic() + 3.0
        while not ready.exists() and time.monotonic() < deadline:
            time.sleep(0.02)
        self.assertTrue(ready.exists(), 'worker did not reach post-delay pre-lock window')
        stop_started = time.monotonic()
        res = self._run_sdk_rc(rc_path, init_path, 'stop', env, timeout=5)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertLess(time.monotonic() - stop_started, 2.0, 'stop must not block or deadlock')
        gate.touch()
        deadline = time.monotonic() + 3.0
        while time.monotonic() < deadline:
            try:
                os.kill(worker_pid, 0)
            except ProcessLookupError:
                break
            time.sleep(0.02)
        self.assertFalse(ubus_log.exists() and 'call service set' in ubus_log.read_text(), 'service started after stop completed')

    def test_sdk_procd_stop_waits_for_committed_boot_start(self):
        set_entered = self.base / 'sdk-set-entered'
        release_set = self.base / 'sdk-release-set'
        set_done = self.base / 'sdk-set-done'
        stop_done = self.base / 'sdk-stop-done'
        ubus_log = self.base / 'inst/ubus.log'
        ubus_body = f'''#!/bin/sh
printf "%s\\n" "$*" >> "{ubus_log}"
if [ "$3" = set ]; then
    : > "{set_entered}"
    while [ ! -e "{release_set}" ]; do /bin/sleep 0.05; done
    : > "{set_done}"
fi
exit 0
'''
        inst, rc_path, init_path, boot_link, cfg, ubus_log, env = self._setup_sdk_procd_sandbox(ubus_body=ubus_body)
        cfg.write_text('# Mclash OpenWrt capture: {"mode":"none","bootDelay":1}\nvalid\n')
        fake_sleep = inst / 'bin/sleep'
        fake_sleep.write_text('#!/bin/sh\nif [ "$1" = 1 ]; then exit 0; fi\nexec /bin/sleep "$@"\n')
        fake_sleep.chmod(0o755)
        res = self._run_sdk_rc(rc_path, boot_link, 'boot', env)
        self.assertEqual(res.returncode, 0, res.stderr)
        deadline = time.monotonic() + 3.0
        while not set_entered.exists() and time.monotonic() < deadline:
            time.sleep(0.02)
        self.assertTrue(set_entered.exists(), 'boot start did not commit to procd ubus set')
        stop_proc = subprocess.Popen(['busybox', 'ash', '-c', f'busybox ash "{rc_path}" "{init_path}" stop && : > "{stop_done}"'],
                                     env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        time.sleep(0.2)
        self.assertIsNone(stop_proc.poll(), 'stop must wait on procd_lock for committed start')
        self.assertFalse(stop_done.exists())
        release_set.touch()
        _, err = stop_proc.communicate(timeout=5)
        self.assertEqual(stop_proc.returncode, 0, err)
        self.assertTrue(set_done.exists())
        self.assertTrue(stop_done.exists())
        actions = [line.split()[2] for line in ubus_log.read_text().splitlines() if line.startswith('call service ')]
        self.assertEqual([a for a in actions if a in ('set', 'delete')], ['set', 'delete'])
        self.assertEqual(actions[-1], 'list')

    def test_sdk_procd_restart_waits_for_outgoing_supervisor_cleanup(self):
        inst, rc_path, init_path, boot_link, cfg, ubus_log, env = self._setup_sdk_procd_sandbox()
        cfg.write_text('# Mclash OpenWrt capture: {"mode":"none"}\nvalid\n')
        state_dir = inst / 'var/run/mclash'
        cleanup_done = self.base / 'supervisor-cleanup-done'
        # Simulate an active mclash-run holding run.pid that takes ~0.35s to finish cleanup
        # and tries to clean stale state, verifying restart waits for it before starting anew.
        holder = subprocess.Popen(['busybox', 'ash', '-c', f'''
            stamp="$(sed 's/^.*) //' "/proc/$$/stat" | awk '{{print $20}}')"
            printf '%s %s\\n' "$$" "$stamp" > "{state_dir / 'run.pid'}"
            sleep 0.35
            : > "{cleanup_done}"
            rm -f "{state_dir / 'run.pid'}"
        '''])
        try:
            deadline = time.monotonic() + 2.0
            while not (state_dir / 'run.pid').exists() and time.monotonic() < deadline:
                time.sleep(0.02)
            self.assertTrue((state_dir / 'run.pid').exists())
            res = self._run_sdk_rc(rc_path, init_path, 'restart', env, timeout=5)
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertTrue(cleanup_done.exists(), 'restart returned before outgoing supervisor finished cleanup')
            self.assertFalse((state_dir / 'run.pid').exists())
            actions = [line.split()[2] for line in ubus_log.read_text().splitlines() if line.startswith('call service ')]
            self.assertEqual([a for a in actions if a in ('set', 'delete')], ['delete', 'set'])
            self.assertIn('list', actions)
        finally:
            if holder.poll() is None:
                holder.terminate()
                holder.wait(timeout=3)

    def test_sdk_procd_restart_and_reload_abort_after_stop_timeout(self):
        inst, rc_path, init_path, _, _, ubus_log, env = self._setup_sdk_procd_sandbox()
        init_path.write_text(init_path.read_text().replace(' + 20 ))', ' + 0 ))'))
        state = inst / 'var/run/mclash'
        stamp = Path('/proc/self/stat').read_text().rsplit(') ', 1)[1].split()[19]
        (state / 'run.pid').write_text(f'{os.getpid()} {stamp}\n')
        runtime = state / 'runtime.yaml'
        runtime.write_text('valid previous runtime\n')
        for action in ['restart', 'reload']:
            with self.subTest(action=action):
                ubus_log.write_text('')
                result = self._run_sdk_rc(rc_path, init_path, action, env)
                self.assertNotEqual(result.returncode, 0, result.stderr)
                actions = [line.split()[2] for line in ubus_log.read_text().splitlines() if line.startswith('call service ')]
                self.assertEqual(actions, ['delete', 'list'])
                self.assertEqual(runtime.read_text(), 'valid previous runtime\n')

    def test_sdk_procd_reports_cleanup_failure_and_aborts_restart_and_reload(self):
        inst, rc_path, init_path, _, _, ubus_log, env = self._setup_sdk_procd_sandbox()
        cleanup_calls = self.base / 'cleanup-calls'
        helpers = ('mclash-network', 'mclash-dashboard')
        for failing in helpers:
            for helper in helpers:
                (inst / 'usr/libexec' / helper).write_text(
                    f'#!/bin/sh\necho "{helper} $1" >> "{cleanup_calls}"\nexit {int(helper == failing)}\n'
                )
            for action in ('stop', 'restart', 'reload'):
                with self.subTest(action=action, failing=failing):
                    ubus_log.write_text('')
                    cleanup_calls.write_text('')
                    result = self._run_sdk_rc(rc_path, init_path, action, env)
                    self.assertNotEqual(result.returncode, 0)
                    self.assertIn('Stop failed: capture or controller cleanup is incomplete', result.stderr)
                    self.assertEqual(cleanup_calls.read_text().splitlines(), [f'{helper} down' for helper in helpers])
                    actions = [line.split()[2] for line in ubus_log.read_text().splitlines() if line.startswith('call service ')]
                    self.assertEqual(actions, ['delete', 'list'])


if __name__ == '__main__':
    unittest.main()
