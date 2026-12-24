import { type } from "arktype";

export const RunScriptToolJsonOutputSchema = type({
  exitCode: "number.integer",
  stdout: "string",
  stderr: "string",
  cwd: "string",
  durationMs: "number",
  startedAt: "string.date.iso",
});
