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
  AnyNodeSystemErrorShortCode,
  NodeSystemErrorEnum,
} from "@/kinds/system/core";
import type {
  AnySerializedNodeSystemErrorCause,
  NodeSystemErrorCause,
  SerializedNodeSystemError,
} from "@/kinds/system/serialized";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/core";

export class NodeSystemError<
  TShortCode extends AnyNodeSystemErrorShortCode,
  TMeta extends AnySerializedBaseErrorMeta,
> extends BaseError<
  NodeSystemErrorEnum[TShortCode]["CODE"],
  NodeSystemErrorCause<TShortCode>,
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
    cause: NodeSystemErrorCause<TShortCode>;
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
    AnySerializedNodeSystemErrorCause,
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
