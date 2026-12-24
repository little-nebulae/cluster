import { type } from "arktype";

import {
  RUN_SCRIPT_TOOL_TIMEOUT_MS_ENUM,
  WORKSPACE_DIRECTORY_PATH,
} from "@/constants";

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
