import { UNEXPECTED_ERROR_CODE } from "@little-nebulae/cluster-core";
import { type } from "arktype";

export const RunScriptToolDataSchema = type({
  exitCode: "number.integer",
  stdout: "string",
  stderr: "string",
  cwd: "string",
  durationMs: "number",
  startedAt: "string.date.iso",
});
export type RunScriptToolData = typeof RunScriptToolDataSchema.infer;

export const RunScriptToolErrorSchema = type({
  code: type.unit(UNEXPECTED_ERROR_CODE),
  message: "string.nonblank",
});
