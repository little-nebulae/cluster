import type { AnySerializedBaseErrorMeta } from "@/error/kinds/base/serialized";
import type { UnexpectedErrorCode } from "@/error/kinds/unexpected/code";
import type { UnexpectedErrorCore } from "@/error/kinds/unexpected/core";
import type { SerializedUnexpectedError } from "@/error/kinds/unexpected/serialized";
import type { SerializeUnknownErrorOptions } from "@/error/utils/serialize-error";

import { BaseError } from "@/error/kinds/base/class";
import { UNEXPECTED_ERROR_CODE } from "@/error/kinds/unexpected/code";
import {
  DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM,
  serializeUnknownError,
} from "@/error/utils/serialize-error";

export class UnexpectedError
  extends BaseError<UnexpectedErrorCode, unknown, AnySerializedBaseErrorMeta>
  implements UnexpectedErrorCore
{
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({
    message,
    cause,
    meta = null,
  }: {
    message: string;
    cause: unknown;
    meta?: AnySerializedBaseErrorMeta;
  }) {
    super({ message, cause, meta });
    this.name = "UnexpectedError";
  }

  serialize({
    maxDepth = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.MAX_DEPTH,
    useToJSON = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.USE_TO_JSON,
  }: SerializeUnknownErrorOptions = {}): SerializedUnexpectedError {
    return {
      name: this.name,
      message: this.message,
      cause: serializeUnknownError(this.cause, { maxDepth, useToJSON }),
      stack: this.stack ?? "",
      code: this.code,
      meta: this.meta,
    };
  }
}
