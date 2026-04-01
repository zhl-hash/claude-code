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

const __default__ = createStub("@ant/computer-use-mcp/types");
export default __default__;
export const ComputerUseHostAdapter = createStub("@ant/computer-use-mcp/types#ComputerUseHostAdapter");
export const CoordinateMode = createStub("@ant/computer-use-mcp/types#CoordinateMode");
export const CuPermissionRequest = createStub("@ant/computer-use-mcp/types#CuPermissionRequest");
export const CuPermissionResponse = createStub("@ant/computer-use-mcp/types#CuPermissionResponse");
export const CuSubGates = createStub("@ant/computer-use-mcp/types#CuSubGates");
export const DEFAULT_GRANT_FLAGS = createStub("@ant/computer-use-mcp/types#DEFAULT_GRANT_FLAGS");
export const Logger = createStub("@ant/computer-use-mcp/types#Logger");
