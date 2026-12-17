import type { AnyBaseErrorMeta, BaseErrorCore } from "@/error/kinds/base/core";
import type {
  AnySerializedBaseErrorMeta,
  SerializedBaseError,
} from "@/error/kinds/base/serialized";
import type { JsonValue } from "@/json/types";

export abstract class BaseError<
  TCode extends string,
  TCause,
  TMeta extends AnyBaseErrorMeta,
>
  extends Error
  implements BaseErrorCore<TCode, TMeta>
{
  abstract readonly code: TCode;
  declare cause: TCause;
  readonly meta: TMeta;

  constructor({
    message,
    cause,
    meta,
  }: {
    message: string;
    cause: TCause;
    meta: TMeta;
  }) {
    super(message, { cause });
    this.name = "BaseError";
    this.meta = meta;
  }

  getCore(): BaseErrorCore<TCode, TMeta> {
    return { code: this.code, message: this.message, meta: this.meta };
  }

  abstract serialize(
    ...args: unknown[]
  ): SerializedBaseError<TCode, JsonValue, AnySerializedBaseErrorMeta>;
}
