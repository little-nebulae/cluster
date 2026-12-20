import type { JsonValue } from "type-fest";

import type {
  BaseErrorCore,
  BaseErrorMeta,
  SerializedBaseError,
  SerializedBaseErrorMeta,
} from "@/error/kinds/base/types";

export abstract class BaseError<
  TCode extends string,
  TCause,
  TMeta extends BaseErrorMeta,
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
  ): SerializedBaseError<TCode, JsonValue, SerializedBaseErrorMeta>;
}
