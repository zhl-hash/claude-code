import { mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run as reconstructStubs } from './reconstruct-stubs.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const outDir = resolve(repoRoot, 'dist');

await reconstructStubs();
mkdirSync(outDir, { recursive: true });

export const defines = {
  'MACRO.VERSION': JSON.stringify('0.0.0+reconstructed'),
  'MACRO.BUILD_TIME': JSON.stringify('1970-01-01T00:00:00.000Z'),
  'MACRO.PACKAGE_URL': JSON.stringify('claude-code-main-reconstructed'),
  'MACRO.FEEDBACK_CHANNEL': JSON.stringify('this repository'),
  'MACRO.ISSUES_EXPLAINER': JSON.stringify('open an issue in this repository'),
  'MACRO.VERSION_CHANGELOG': JSON.stringify('')
};

const args = [
  'build',
  '--target',
  'bun',
  '--root',
  './src/entrypoints',
  './src/entrypoints/cli.tsx',
  '--outdir',
  outDir
];

for (const [key, value] of Object.entries(defines)) {
  args.push('--define', `${key}=${value}`);
}

const result = spawnSync('bun', args, {
  cwd: repoRoot,
  stdio: 'inherit'
});

if (typeof result.status === 'number') {
  process.exit(result.status);
}

process.exit(1);
