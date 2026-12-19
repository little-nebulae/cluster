import {
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { type } from "arktype";

import { NodeAbortErrorCodeSchema } from "@/kinds/abort/core";

export const SerializedNodeAbortErrorCauseSchema = type({
  "...": type.instanceOf(Error),
  name: type.unit("AbortError"),
  cause: JsonValueSchema,
  code: type.unit("ABORT_ERR"),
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
