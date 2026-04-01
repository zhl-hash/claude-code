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

const __default__ = createStub("@ant/computer-use-mcp");
export default __default__;
export const API_RESIZE_PARAMS = createStub("@ant/computer-use-mcp#API_RESIZE_PARAMS");
export const ComputerExecutor = createStub("@ant/computer-use-mcp#ComputerExecutor");
export const ComputerUseSessionContext = createStub("@ant/computer-use-mcp#ComputerUseSessionContext");
export const CuCallToolResult = createStub("@ant/computer-use-mcp#CuCallToolResult");
export const CuPermissionRequest = createStub("@ant/computer-use-mcp#CuPermissionRequest");
export const CuPermissionResponse = createStub("@ant/computer-use-mcp#CuPermissionResponse");
export const DEFAULT_GRANT_FLAGS = createStub("@ant/computer-use-mcp#DEFAULT_GRANT_FLAGS");
export const DisplayGeometry = createStub("@ant/computer-use-mcp#DisplayGeometry");
export const FrontmostApp = createStub("@ant/computer-use-mcp#FrontmostApp");
export const InstalledApp = createStub("@ant/computer-use-mcp#InstalledApp");
export const ResolvePrepareCaptureResult = createStub("@ant/computer-use-mcp#ResolvePrepareCaptureResult");
export const RunningApp = createStub("@ant/computer-use-mcp#RunningApp");
export const ScreenshotDims = createStub("@ant/computer-use-mcp#ScreenshotDims");
export const ScreenshotResult = createStub("@ant/computer-use-mcp#ScreenshotResult");
export const bindSessionContext = createStub("@ant/computer-use-mcp#bindSessionContext");
export const buildComputerUseTools = createStub("@ant/computer-use-mcp#buildComputerUseTools");
export const createComputerUseMcpServer = createStub("@ant/computer-use-mcp#createComputerUseMcpServer");
export const targetImageSize = createStub("@ant/computer-use-mcp#targetImageSize");
