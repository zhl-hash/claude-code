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

const __default__ = createStub("@ant/computer-use-input");
export default __default__;
export const ComputerUseInput = createStub("@ant/computer-use-input#ComputerUseInput");
export const ComputerUseInputAPI = createStub("@ant/computer-use-input#ComputerUseInputAPI");
