import { type } from "arktype";

export const RUN_SCRIPT_TOOL_ENUM = {
  TIMEOUT_MS: {
    MAX: 300_000,
    DEFAULT: 60_000,
  },
} as const;

export const RunScriptToolInputSchema = type({
  script: "string.nonblank",
  "cwd?": "string.nonblank",
  timeoutMs: type("number.integer")
    .moreThan(0)
    .atMost(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.MAX)
    .default(RUN_SCRIPT_TOOL_ENUM.TIMEOUT_MS.DEFAULT),
});
