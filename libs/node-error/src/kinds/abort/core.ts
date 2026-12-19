import { BaseErrorCoreSchema } from "@little-nebulae/cluster-core";
import { type } from "arktype";

export const NODE_ABORT_ERROR_CODE = "NODE_ABORT_ERROR";
export type NodeAbortErrorCode = typeof NODE_ABORT_ERROR_CODE;
export const NodeAbortErrorCodeSchema = type.unit(NODE_ABORT_ERROR_CODE);

export const NodeAbortErrorMetaSchema = type({
  aborted: "boolean",
  reason: "unknown",
});
export type NodeAbortErrorMeta = typeof NodeAbortErrorMetaSchema.infer;

export const NodeAbortErrorCoreSchema = BaseErrorCoreSchema(
  NodeAbortErrorCodeSchema,
  NodeAbortErrorMetaSchema,
);
export type NodeAbortErrorCore = typeof NodeAbortErrorCoreSchema.infer;
