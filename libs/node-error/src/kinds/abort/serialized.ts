import {
  ErrorObjectSchema,
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { type } from "arktype";

import { NodeAbortErrorCodeSchema } from "@/kinds/abort/core";

export const NODE_ABORT_ERROR_CAUSE_CODE = "ABORT_ERR";

export const SerializedNodeAbortErrorCauseSchema = type({
  "...": ErrorObjectSchema,
  name: type.unit("AbortError"),
  cause: JsonValueSchema,
  code: type.unit(NODE_ABORT_ERROR_CAUSE_CODE),
});
export type SerializedNodeAbortErrorCause =
  typeof SerializedNodeAbortErrorCauseSchema.infer;

export const SerializedNodeAbortErrorSchema = SerializedBaseErrorSchema(
  NodeAbortErrorCodeSchema,
  SerializedNodeAbortErrorCauseSchema,
  "null",
);
export type SerializedNodeAbortError =
  typeof SerializedNodeAbortErrorSchema.infer;
