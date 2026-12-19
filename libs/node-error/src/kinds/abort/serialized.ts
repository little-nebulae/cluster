import {
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";

import { NodeAbortErrorCodeSchema } from "@/kinds/abort/core";

export const SerializedNodeAbortErrorSchema = SerializedBaseErrorSchema(
  NodeAbortErrorCodeSchema,
  JsonValueSchema,
  "null",
);
export type SerializedNodeAbortError =
  typeof SerializedNodeAbortErrorSchema.infer;
