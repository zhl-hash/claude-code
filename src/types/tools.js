// @ts-nocheck
// Auto-generated placeholder. The original module is missing from this leaked source tree.
import { createStub } from '../__generated__/stubRuntime.js';

const __default__ = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js");
export default __default__;
export const '');
  return rest ? `Start-Sleep ${secs = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#'');\n  return rest ? `Start-Sleep ${secs");
export const // First statement only — split on PS statement separators: `;` = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#// First statement only — split on PS statement separators: `;`");
export const // `&`/`&&`/`||` (pwsh 7+) = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#// `&`/`&&`/`||` (pwsh 7+)");
export const 10);
  if (secs < 2) return null; // sub-2s sleeps are fine (rate limiting = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#10);\n  if (secs < 2) return null; // sub-2s sleeps are fine (rate limiting");
export const AgentToolProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#AgentToolProgress");
export const BashProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#BashProgress");
export const MCPProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#MCPProgress");
export const PowerShellProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#PowerShellProgress");
export const REPLToolProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#REPLToolProgress");
export const SdkWorkflowProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#SdkWorkflowProgress");
export const ShellProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#ShellProgress");
export const SkillToolProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#SkillToolProgress");
export const Start-Sleep -Seconds N = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#Start-Sleep -Seconds N");
export const Start-Sleep -s N = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#Start-Sleep -s N");
export const TaskOutputProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#TaskOutputProgress");
export const ToolProgressData = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#ToolProgressData");
export const WebSearchProgress = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#WebSearchProgress");
export const `|` = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#`|`");
export const and newline (PS's primary separator). This is
  // intentionally shallow — sleep inside script blocks = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#and newline (PS's primary separator). This is\n  // intentionally shallow — sleep inside script blocks");
export const const schema = feature('KAIROS') ? fullInputSchema() : fullInputSchema().omit({
    cwd: true = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#const schema = feature('KAIROS') ? fullInputSchema() : fullInputSchema().omit({\n    cwd: true");
export const durationSeconds: z
      .number()
      .describe('Time taken to complete the search operation') = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#durationSeconds: z\n      .number()\n      .describe('Time taken to complete the search operation')");
export const isSearch: boolean;
  isRead: boolean;
  isList: boolean; = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#isSearch: boolean;\n  isRead: boolean;\n  isList: boolean;");
export const or later
  // pipeline stages is fine. Matches BashTool's splitCommandWithOperators
  // intent (src/utils/bash/commands.ts) without a full PS parser.
  const first = command.trim().split(/[;|&\r\n]/)[0]?.trim() ?? '';
  // Match: Start-Sleep N = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#or later\n  // pipeline stages is fine. Matches BashTool's splitCommandWithOperators\n  // intent (src/utils/bash/commands.ts) without a full PS parser.\n  const first = command.trim().split(/[;|&\\r\\n]/)[0]?.trim() ?? '';\n  // Match: Start-Sleep N");
export const pacing)

  const rest = command.trim().slice(first.length).replace(/^[\s;|&]+/ = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#pacing)\n\n  const rest = command.trim().slice(first.length).replace(/^[\\s;|&]+/");
export const query: z.string().describe('The search query that was executed') = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#query: z.string().describe('The search query that was executed')");
export const results: z
      .array(z.union([searchResultSchema() = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#results: z\n      .array(z.union([searchResultSchema()");
export const sleep N
  // (case-insensitive; -Seconds can be abbreviated to -s per PS convention)
  const m = /^(?:start-sleep|sleep)(?:\s+-s(?:econds)?)?\s+(\d+)\s*$/i.exec(first);
  if (!m) return null;
  const secs = parseInt(m[1]! = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#sleep N\n  // (case-insensitive; -Seconds can be abbreviated to -s per PS convention)\n  const m = /^(?:start-sleep|sleep)(?:\\s+-s(?:econds)?)?\\s+(\\d+)\\s*$/i.exec(first);\n  if (!m) return null;\n  const secs = parseInt(m[1]!");
export const subshells = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#subshells");
export const z.string()]))
      .describe('Search results and/or text commentary from the model') = createStub("/Users/zhl/lern/claude-code-main/src/types/tools.js#z.string()]))\n      .describe('Search results and/or text commentary from the model')");
