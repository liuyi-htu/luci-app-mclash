#!/usr/bin/env python3
"""Installed language package changes built-in names and all references."""
from pathlib import Path
import os
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]

class ConfigLanguageTest(unittest.TestCase):
    def test_install_and_remove_chinese_catalog(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            catalog = folder / 'mclash.zh-cn.lmo'
            helper = folder / 'language'
            source = (ROOT / 'root/usr/libexec/mclash-config-language').read_text()
            for path in ['/usr/lib/lua/luci/i18n/mclash.zh-cn.lmo', '/usr/lib/ucode/luci/i18n/mclash.zh-cn.lmo']:
                source = source.replace(path, str(catalog))
            source = source.replace('/usr/share/mclash/legacy-config.sed', str(ROOT / 'root/usr/share/mclash/legacy-config.sed'))
            helper.write_text(source)
            content = 'proxy-groups: [{name: "🚀 Domestic", proxies: [Custom]}, {name: "🌍 Foreign", proxies: ["🚀 Domestic"]}]\nrules: ["MATCH,🌍 Foreign"]\n# Custom name stays unchanged\n'
            def run(text):
                return subprocess.run(['busybox', 'ash', str(helper)], input=text, text=True, capture_output=True, check=True).stdout
            self.assertEqual(run(content), content)
            legacy_reject = '# Mclash ' + '\u4ee3\u7406\u7ec4' + ' REJECT: {"Custom":true}\n'
            self.assertEqual(run(legacy_reject), '# Mclash group-reject: {"Custom":true}\n')
            legacy_ip = '# Mclash ' + '\u4ee3\u7406\u7ec4 IP \u7b5b\u9009' + ': {"Custom":"ipv4"}\n'
            self.assertEqual(run(legacy_ip), '# Mclash group-ip-filters: {"Custom":"ipv4"}\n')
            catalog.write_bytes(b'catalog')
            chinese = run(content)
            self.assertIn('name: "🚀 \u56fd\u5185"', chinese)
            self.assertIn('proxies: ["🚀 \u56fd\u5185"]', chinese)
            self.assertIn('MATCH,🌍 \u56fd\u5916', chinese)
            self.assertIn('Custom', chinese)
            catalog.unlink()
            self.assertEqual(run(chinese), content)

            # Custom names containing built-in group names must stay untouched in both modes.
            mixed = (
                '# Mclash OpenWrt subscription-names: ["My 🌍 Foreign Sub", "🚀 Domestic Backup"]\n'
                '# Mclash group-filters: {"🚀 Domestic":"","My 🚀 Domestic":"^JP"}\n'
                'proxies:\n'
                '  - {name: "🚀 Domestic Copy", type: http, server: 1.1.1.1, port: 80, dialer-proxy: "🚀 Domestic"}\n'
                'proxy-groups:\n'
                '  - {name: "🚀 Domestic", type: select, proxies: ["🚀 Domestic Copy", "🌍 Foreign"]}\n'
                '  - {name: "Backup 🌍 Foreign", type: select, proxies: ["🌍 Foreign", "🚀 Domestic Copy"]}\n'
                'rules:\n'
                '  - "DOMAIN,example.com,🌍 Foreign"\n'
                '  - "SUB-RULE,(DOMAIN,x),🚀 Domestic"\n'
                '  - "MATCH,🚀 Domestic"\n'
                'sub-rules:\n'
                '  "🚀 Domestic":\n'
                '    - "MATCH,🌍 Foreign"\n'
            )
            catalog.write_bytes(b'catalog')
            mixed_zh = run(mixed)
            self.assertIn('subscription-names: ["My 🌍 Foreign Sub", "🚀 Domestic Backup"]', mixed_zh)
            self.assertIn('group-filters: {"🚀 \u56fd\u5185":"","My 🚀 Domestic":"^JP"}', mixed_zh)
            self.assertIn('name: "🚀 Domestic Copy"', mixed_zh)
            self.assertIn('dialer-proxy: "🚀 \u56fd\u5185"', mixed_zh)
            self.assertIn('name: "🚀 \u56fd\u5185"', mixed_zh)
            self.assertIn('name: "Backup 🌍 Foreign"', mixed_zh)
            self.assertIn('"DOMAIN,example.com,🌍 \u56fd\u5916"', mixed_zh)
            self.assertIn('"SUB-RULE,(DOMAIN,x),🚀 Domestic"', mixed_zh)
            self.assertIn('"MATCH,🚀 \u56fd\u5185"', mixed_zh)
            self.assertIn('"MATCH,🌍 \u56fd\u5916"', mixed_zh)
            catalog.unlink()
            self.assertEqual(run(mixed_zh), mixed)

            for group_indent in ('', '  '):
                for rule_indent in ('', '  '):
                    for section in (
                        'sub-rules:\n  Route: ["MATCH,🌍 Foreign"]\n',
                        'sub-rules: {Route: ["MATCH,🌍 Foreign"]}\n',
                        'sub-rules:\n  Route: [\n    "MATCH,🌍 Foreign"\n  ]\n',
                    ):
                        block = (
                            f'proxy-groups:\n{group_indent}- name: "🌍 Foreign" # group\n'
                            f'{group_indent}  type: select\n{group_indent}  proxies: [DIRECT]\n'
                            f'rules:\n{rule_indent}- "SUB-RULE,(DOMAIN,example.test),Route"\n'
                            f'{rule_indent}- MATCH,🌍 Foreign # fallback\n{section}'
                        )
                        catalog.write_bytes(b'catalog')
                        localized = run(block)
                        self.assertNotIn('🌍 Foreign', localized)
                        self.assertEqual(localized.count('🌍 \u56fd\u5916'), 3)
                        if core := os.environ.get('MCLASH_TEST_CORE'):
                            profile = folder / 'profile.yaml'
                            profile.write_text(localized)
                            check = subprocess.run([core, '-t', '-d', folder, '-f', profile],
                                                   capture_output=True, text=True, timeout=10)
                            self.assertEqual(check.returncode, 0, check.stdout + check.stderr)
                        catalog.unlink()
                        self.assertEqual(run(localized), block)

            # Sequence-item `- proxies:` and DNS selectors with spaces, inline comments, or percent-encoding.
            edge = (
                'mixed-port: 7890\n'
                'mode: rule\n'
                'proxies: []\n'
                'proxy-groups:\n'
                '  - proxies: [🚀 Domestic]\n'
                '    name: 🌍 Foreign\n'
                '    type: select\n'
                '  - proxies: # block list first\n'
                '      - DIRECT\n'
                '    name: 🚀 Domestic\n'
                '    type: select\n'
                'dns:\n'
                '  enable: true\n'
                '  default-nameserver: [223.5.5.5]\n'
                '  nameserver: [ https://1.1.1.1/dns-query#🌍 Foreign ]\n'
                '  fallback:\n'
                '    - https://8.8.8.8/dns-query#🌍 Foreign # inline comment\n'
                '    - "https://9.9.9.9/dns-query#%F0%9F%8C%8D%20Foreign&ecs=1.1.1.0/24"\n'
                'rules:\n'
                '  - MATCH,🌍 Foreign\n'
            )
            catalog.write_bytes(b'catalog')
            edge_zh = run(edge)
            self.assertNotIn('🌍 Foreign', edge_zh)
            self.assertNotIn('🚀 Domestic', edge_zh)
            self.assertNotIn('%F0%9F%8C%8D%20Foreign', edge_zh)
            self.assertIn('- proxies: [🚀 \u56fd\u5185]', edge_zh)
            self.assertIn('[ https://1.1.1.1/dns-query#🌍 \u56fd\u5916 ]', edge_zh)
            self.assertIn('#🌍 \u56fd\u5916 # inline comment', edge_zh)
            self.assertIn('#%F0%9F%8C%8D%20%E5%9B%BD%E5%A4%96&ecs=1.1.1.0/24', edge_zh)
            if core := os.environ.get('MCLASH_TEST_CORE'):
                edge_profile = folder / 'edge.yaml'
                edge_profile.write_text(edge_zh)
                check = subprocess.run([core, '-t', '-d', folder, '-f', edge_profile],
                                       capture_output=True, text=True, timeout=10)
                self.assertEqual(check.returncode, 0, check.stdout + check.stderr)
            catalog.unlink()
            self.assertEqual(run(edge_zh), edge)

if __name__ == '__main__':
    unittest.main()
