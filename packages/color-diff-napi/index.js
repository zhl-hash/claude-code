// @ts-nocheck
// Auto-generated placeholder package. The real module is not available in the leaked source tree.
const createStub = (label) =>
  new Proxy(
    function stub() {
      throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`);
    },
    {
      get(_target, prop) {
        if (prop === '__esModule') return true;
        if (prop === 'default') return createStub(label);
        if (prop === 'then') return undefined;
        return createStub(`${label}.${String(prop)}`);
      },
      apply() {
        throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`);
      },
      construct() {
        throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`);
      }
    }
  );

export const ColorDiff = createStub("color-diff-napi#ColorDiff");
export const ColorFile = createStub("color-diff-napi#ColorFile");
export const SyntaxTheme = createStub("color-diff-napi#SyntaxTheme");
export const getSyntaxTheme = createStub("color-diff-napi#getSyntaxTheme");
