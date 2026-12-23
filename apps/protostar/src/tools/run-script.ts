import { tool } from "ai";
import { type } from "arktype";

import { WORKSPACE_DIRECTORY_PATH } from "@/constants";

export const RUN_SCRIPT_TOOL_ENUM = {
  TIMEOUT_MS: {
    MAX: 300_000, // 5 minutes
    DEFAULT: 180_000, // 3 minutes
  },
} as const;

export const RunScriptToolInputSchema = type({
  script: "string.nonblank",
  cwd: type("string.nonblank").default(WORKSPACE_DIRECTORY_PATH),
  "env?": "Record<string, string>",
  timeoutMs: type("number.integer")
    .moreThan(0)
    .atMost(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.MAX)
    .default(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.DEFAULT),
});
export type RunScriptToolInput = typeof RunScriptToolInputSchema.infer;

export const RunScriptToolOutputSchema = type.or(
  {
    success: "true",
    data: {
      exitCode: "number.integer",
      stdout: "string",
      stderr: "string",
      cwd: "string",
      durationMs: "number | undefined",
      startedAt: "string.date.iso",
    },
  },
  {
    success: "false",
    error: {
      code: "string.nonblank",
      message: "string.nonblank",
      meta: "object.json | null",
    },
  },
);

export const runScriptTool = tool({
  description: "Run TypeScript code with Bun, blocking until completion.",
  inputSchema: RunScriptToolInputSchema,
  outputSchema: RunScriptToolOutputSchema,
});
