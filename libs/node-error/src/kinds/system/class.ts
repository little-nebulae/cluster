import type {
  BaseErrorMeta,
  SerializedBaseErrorMeta,
} from "@little-nebulae/cluster-core";

import { BaseError, serializeUnknownError } from "@little-nebulae/cluster-core";

import type {
  NodeSystemErrorCause,
  NodeSystemErrorCode,
  NodeSystemErrorShortCode,
  SerializedNodeSystemError,
} from "@/kinds/system/types";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export class NodeSystemError<
  TShortCode extends NodeSystemErrorShortCode,
  TMeta extends BaseErrorMeta,
> extends BaseError<
  NodeSystemErrorCode<TShortCode>,
  NodeSystemErrorCause<TShortCode>,
  TMeta
> {
  readonly code: NodeSystemErrorCode<TShortCode>;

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

  static isCause<TShortCode extends NodeSystemErrorShortCode>(
    shortCode: TShortCode,
    exception: NodeJS.ErrnoException,
  ): exception is NodeSystemErrorCause<TShortCode> {
    return exception.errno === NODE_SYSTEM_ERROR_ENUM[shortCode]["ERRNO"];
  }

  serialize<TSerializedMeta extends SerializedBaseErrorMeta>(
    serializeMeta: (meta: TMeta) => TSerializedMeta,
  ): SerializedNodeSystemError<TShortCode, TSerializedMeta> {
    return {
      name: this.name,
      message: this.message,
      cause: {
        ...this.cause,
        cause: serializeUnknownError(this.cause.cause),
      },
      stack: this.stack ?? "",
      code: this.code,
      meta: serializeMeta(this.meta),
    };
  }
}
