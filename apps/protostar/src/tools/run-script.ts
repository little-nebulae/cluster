import { type } from "arktype";

export const RunScriptToolInputSchema = type({
  script: "string.nonblank",
  "cwd?": "string.nonblank",
});
