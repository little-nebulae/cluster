import type {
  BaseErrorCore,
  SerializedBaseError,
  UnknownErrorObject,
} from "@little-nebulae/cluster-core";

import type {
  NODE_ABORT_ERROR_CAUSE_CODE,
  NODE_ABORT_ERROR_CODE,
} from "@/kinds/abort/constants";

export type NodeAbortErrorCode = typeof NODE_ABORT_ERROR_CODE;

export type NodeAbortErrorCore = BaseErrorCore<NodeAbortErrorCode, null>;

export type NodeAbortErrorCauseCode = typeof NODE_ABORT_ERROR_CAUSE_CODE;

export type SerializedNodeAbortErrorCause = {
  name: "AbortError";
  message: string;
  cause: UnknownErrorObject;
  stack?: string;
  code: NodeAbortErrorCauseCode;
};

export type SerializedNodeAbortError = SerializedBaseError<
  NodeAbortErrorCode,
  SerializedNodeAbortErrorCause,
  null
>;
