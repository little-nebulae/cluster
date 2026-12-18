import type {
  AnySerializedBaseErrorMeta,
  SerializeUnknownErrorOptions,
} from "@little-nebulae/cluster-core";

import {
  BaseError,
  DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM,
  serializeUnknownError,
} from "@little-nebulae/cluster-core";

import type {
  AnySerializedNodeErrnoException,
  NodeSystemErrorCause,
} from "@/kinds/system/cause";
import type { AnyNodeSystemErrorShortCode } from "@/kinds/system/code";
import type { NodeSystemErrorEnum } from "@/kinds/system/constants";
import type { SerializedNodeSystemError } from "@/kinds/system/serialized";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export class NodeSystemError<
  TShortCode extends AnyNodeSystemErrorShortCode,
  TMeta extends AnySerializedBaseErrorMeta,
> extends BaseError<
  NodeSystemErrorEnum[TShortCode]["CODE"],
  NodeSystemErrorCause<NodeSystemErrorEnum[TShortCode]["ERRNO"]>,
  TMeta
> {
  readonly code: NodeSystemErrorEnum[TShortCode]["CODE"];

  constructor({
    message,
    shortCode,
    cause,
    meta,
  }: {
    message?: string;
    shortCode: TShortCode;
    cause: NodeSystemErrorCause<NodeSystemErrorEnum[TShortCode]["ERRNO"]>;
    meta: TMeta;
  }) {
    super({ message: message ?? cause.message, cause, meta });
    this.name = "NodeSystemError";
    this.code = NODE_SYSTEM_ERROR_ENUM[shortCode].CODE;
  }

  serialize({
    maxDepth = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.MAX_DEPTH,
    useToJSON = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.USE_TO_JSON,
  }: SerializeUnknownErrorOptions = {}): SerializedNodeSystemError<
    NodeSystemErrorEnum[TShortCode]["CODE"],
    AnySerializedNodeErrnoException,
    AnySerializedBaseErrorMeta
  > {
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
