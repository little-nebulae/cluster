import { Sandbox } from "@vercel/sandbox";
import { tool } from "ai";
import { type } from "arktype";

export const RUN_SCRIPT_TOOL_ENUM = {
  TIMEOUT_MS: {
    MAX: 300_000, // 5 minutes
    DEFAULT: 180_000, // 3 minutes
  },
} as const;

export const RunScriptToolInputSchema = type({
  script: "string.nonblank",
  "cwd?": "string.nonblank",
  "env?": "Record<string, string>",
  timeoutMs: type("number.integer")
    .moreThan(0)
    .atMost(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.MAX)
    .default(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.DEFAULT),
});

export const RunScriptToolOutputSchema = type.or(
  {
    success: "true",
    data: {
      exitCode: "number.integer",
      output: "string",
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

export const RunScriptToolContextSchema = type({
  sandbox: type.instanceOf(Sandbox),
  date: "Date",
});

export const runScriptTool = tool({
  description: "Run TypeScript code with Bun, blocking until completion.",
  inputSchema: RunScriptToolInputSchema,
  outputSchema: RunScriptToolOutputSchema,
  contextSchema: RunScriptToolContextSchema,
});
