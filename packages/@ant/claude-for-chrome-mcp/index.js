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

const __default__ = createStub("@ant/claude-for-chrome-mcp");
export default __default__;
export const BROWSER_TOOLS = [];
export const ClaudeForChromeContext = createStub("@ant/claude-for-chrome-mcp#ClaudeForChromeContext");
export const Logger = createStub("@ant/claude-for-chrome-mcp#Logger");
export const PermissionMode = {
  ask: "ask",
  skip_all_permission_checks: "skip_all_permission_checks",
  follow_a_plan: "follow_a_plan"
};
export const createClaudeForChromeMcpServer = createStub("@ant/claude-for-chrome-mcp#createClaudeForChromeMcpServer");
