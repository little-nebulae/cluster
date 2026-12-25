import { UNEXPECTED_ERROR_CODE } from "@little-nebulae/cluster-core";
import { type } from "arktype";

import { DISALLOWED_PARALLEL_TOOL_CALLS_ERROR_CODE } from "@/constants";

export const ShutDownToolDataSchema = type({
  startedAt: "string.date.iso",
  "warning?":
    "'The shutDown tool has been called more than once this turn. Only this call will be counted. The others will be dropped.'",
});

export const ShutDownToolErrorSchema = type.or(
  {
    code: type.unit(UNEXPECTED_ERROR_CODE),
    message: "string.nonblank",
  },
  {
    code: type.unit(DISALLOWED_PARALLEL_TOOL_CALLS_ERROR_CODE),
    message: "'Only 1 call to the shutDown tool is allowed per turn.'",
  },
);
