// Polyfill for bun:bundle in compiled executables
const enabledFeatures = new Set(
  (process.env.CLAUDE_CODE_FEATURES || '')
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
);

export function feature(name) {
  return enabledFeatures.has(name);
}
