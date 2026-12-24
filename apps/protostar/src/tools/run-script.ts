import type { ToolCallPart } from "ai";
import type { JsonObject } from "type-fest";

import { tool } from "ai";
import { type } from "arktype";

import { WORKSPACE_DIRECTORY_PATH } from "@/constants";

export const RUN_SCRIPT_TOOL_NAME = "runScript";
export type RunScriptToolName = typeof RUN_SCRIPT_TOOL_NAME;

export const RUN_SCRIPT_TOOL_TIMEOUT_MS_ENUM = {
  MAX: 300_000, // 5 minutes
  DEFAULT: 180_000, // 3 minutes
} as const;

export const RunScriptToolInputSchema = type({
  script: "string.nonblank",
  cwd: type("string.nonblank").default(WORKSPACE_DIRECTORY_PATH),
  "env?": "Record<string, string>",
  timeoutMs: type("number.integer")
    .moreThan(0)
    .atMost(RUN_SCRIPT_TOOL_TIMEOUT_MS_ENUM.MAX)
    .default(RUN_SCRIPT_TOOL_TIMEOUT_MS_ENUM.DEFAULT),
});
export type RunScriptToolInput = typeof RunScriptToolInputSchema.infer;

export const RUN_SCRIPT_TOOL_STATUS_ENUM = {
  FINISHED: "finished",
  ERRORED: "errored",
} as const;

export const RunScriptToolOutputSchema = type.or(
  {
    status: type.unit(RUN_SCRIPT_TOOL_STATUS_ENUM.FINISHED),
    data: {
      exitCode: "number.integer",
      stdout: "string",
      stderr: "string",
      cwd: "string",
      durationMs: "number",
      startedAt: "string.date.iso",
    },
  },
  {
    status: type.unit(RUN_SCRIPT_TOOL_STATUS_ENUM.ERRORED),
    error: {
      code: "string.nonblank",
      message: "string.nonblank",
      meta: type(
        "Record<string, string | number | boolean | null | object.json> | null",
      ).as<JsonObject>(),
    },
  },
);
export type RunScriptToolOutput = typeof RunScriptToolOutputSchema.infer;

export const runScriptTool = tool({
  strict: true,
  description: "Run TypeScript code with Bun, blocking until completion.",
  inputSchema: RunScriptToolInputSchema,
  outputSchema: RunScriptToolOutputSchema,
});

export interface RunScriptToolCallPart extends ToolCallPart {
  toolName: RunScriptToolName;
  input: RunScriptToolInput;
}
