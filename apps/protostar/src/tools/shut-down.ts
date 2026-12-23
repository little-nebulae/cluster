import type { ToolCallPart } from "ai";

import { tool } from "ai";
import { type } from "arktype";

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
  name: "shutDown";
  args: ShutDownToolInput;
}
