import type { JsonValue } from "type-fest";

import type {
  BaseErrorMeta,
  SerializedBaseErrorMeta,
} from "@/error/kinds/base/types";
import type { UnexpectedErrorCode } from "@/error/kinds/unexpected/code";
import type {
  SerializedUnexpectedError,
  UnexpectedErrorCore,
} from "@/error/kinds/unexpected/types";

import { BaseError } from "@/error/kinds/base/class";
import { UNEXPECTED_ERROR_CODE } from "@/error/kinds/unexpected/code";

export class UnexpectedError<TCause, TMeta extends BaseErrorMeta>
  extends BaseError<UnexpectedErrorCode, TCause, TMeta>
  implements UnexpectedErrorCore
{
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({
    message,
    cause,
    meta,
  }: {
    message: string;
    cause: TCause;
    meta: TMeta;
  }) {
    super({ message, cause, meta });
    this.name = "UnexpectedError";
  }

  serialize<
    TSerializedCause extends JsonValue,
    TSerializedMeta extends SerializedBaseErrorMeta,
  >({
    serializeCause,
    serializeMeta,
  }: {
    serializeCause: (cause: TCause) => TSerializedCause;
    serializeMeta: (meta: TMeta) => TSerializedMeta;
  }): SerializedUnexpectedError<TSerializedCause, TSerializedMeta> {
    return {
      name: this.name,
      message: this.message,
      cause: serializeCause(this.cause),
      stack: this.stack ?? "",
      code: this.code,
      meta: serializeMeta(this.meta),
    };
  }
}
