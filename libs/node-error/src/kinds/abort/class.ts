import type { SerializeUnknownErrorOptions } from "@little-nebulae/cluster-core";
import type { Except } from "type-fest";

import {
  BaseError,
  DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM,
  serializeUnknownError,
} from "@little-nebulae/cluster-core";

import type {
  NodeAbortErrorCode,
  NodeAbortErrorCore,
} from "@/kinds/abort/core";
import type {
  SerializedNodeAbortError,
  SerializedNodeAbortErrorCause,
} from "@/kinds/abort/serialized";

import { NODE_ABORT_ERROR_CODE } from "@/kinds/abort/core";
import { NODE_ABORT_ERROR_CAUSE_CODE } from "@/kinds/abort/serialized";

export interface NodeAbortErrorCause extends Except<
  SerializedNodeAbortErrorCause,
  "cause"
> {
  cause?: unknown;
}

export class NodeAbortError
  extends BaseError<NodeAbortErrorCode, NodeAbortErrorCause, null>
  implements NodeAbortErrorCore
{
  readonly code = NODE_ABORT_ERROR_CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeAbortErrorCause;
  }) {
    super({ message: message ?? cause.message, cause, meta: null });
    this.name = "NodeAbortError";
  }

  static isCause(error: Error): error is NodeAbortErrorCause {
    if (error instanceof DOMException) {
      return false;
    }
    return "code" in error && error.code === NODE_ABORT_ERROR_CAUSE_CODE;
  }

  serialize({
    maxDepth = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.MAX_DEPTH,
    useToJSON = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.USE_TO_JSON,
  }: SerializeUnknownErrorOptions = {}): SerializedNodeAbortError {
    return {
      name: this.name,
      message: this.message,
      cause: {
        ...this.cause,
        cause: serializeUnknownError(this.cause.cause, { maxDepth, useToJSON }),
      },
      stack: this.stack ?? "",
      code: this.code,
      meta: this.meta,
    };
  }
}
