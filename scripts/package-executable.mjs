import { mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run as reconstructStubs } from './reconstruct-stubs.mjs';

const defines = {
  'MACRO.VERSION': JSON.stringify('0.0.0+reconstructed'),
  'MACRO.BUILD_TIME': JSON.stringify('1970-01-01T00:00:00.000Z'),
  'MACRO.PACKAGE_URL': JSON.stringify('claude-code-main-reconstructed'),
  'MACRO.FEEDBACK_CHANNEL': JSON.stringify('this repository'),
  'MACRO.ISSUES_EXPLAINER': JSON.stringify('open an issue in this repository'),
  'MACRO.VERSION_CHANGELOG': JSON.stringify('')
};

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const outDir = resolve(repoRoot, 'release');

await reconstructStubs();
console.log('Stubs reconstructed, starting compilation...');
mkdirSync(outDir, { recursive: true });

const targets = [
  { platform: 'bun-darwin-arm64', suffix: '-macos-arm64' },
  { platform: 'bun-darwin-x64', suffix: '-macos-x64' },
  { platform: 'bun-linux-arm64', suffix: '-linux-arm64' },
  { platform: 'bun-linux-x64', suffix: '-linux-x64' },
  { platform: 'bun-windows-x64', suffix: '-windows-x64.exe' }
];

for (const { platform, suffix } of targets) {
  const outFile = resolve(outDir, `claude-code${suffix}`);
  console.log(`Building for ${platform}...`);

  const args = [
    'build',
    '--compile',
    '--minify',
    '--target',
    platform,
    '--outfile',
    outFile,
    './src/entrypoints/cli.tsx'
  ];

  for (const [key, value] of Object.entries(defines)) {
    args.push('--define', `${key}=${value}`);
  }

  const result = spawnSync('bun', args, {
    cwd: repoRoot,
    stdio: 'inherit'
  });

  if (result.status !== 0) {
    console.error(`Failed to build for ${platform}`);
    process.exit(result.status || 1);
  }
}

console.log('All platforms built successfully!');
