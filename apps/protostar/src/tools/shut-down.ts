import type { ToolCallPart } from "ai";

import { tool } from "ai";
import { type } from "arktype";

export const SHUT_DOWN_TOOL_NAME = "shutDown";
export type ShutDownToolName = typeof SHUT_DOWN_TOOL_NAME;

export const ShutDownToolInputSchema = type({
  reason: "string.nonblank",
});
export type ShutDownToolInput = typeof ShutDownToolInputSchema.infer;

export const shutDownTool = tool({
  strict: true,
  description: "Stop operating",
  inputSchema: ShutDownToolInputSchema,
});

export interface ShutDownToolCallPart extends ToolCallPart {
  toolName: ShutDownToolName;
  args: ShutDownToolInput;
}
