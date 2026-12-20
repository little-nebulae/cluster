import type { JsonObject, JsonValue } from "type-fest";

// Core types
export type BaseErrorMeta = Record<string, unknown> | null;

export interface BaseErrorCore<
  TCode extends string,
  TMeta extends BaseErrorMeta,
> {
  code: TCode;
  message: string;
  meta: TMeta;
}

export type AnyBaseErrorCore = BaseErrorCore<string, BaseErrorMeta>;

// Serialized types
export type SerializedBaseErrorMeta = JsonObject | null;

export interface SerializedBaseError<
  TCode extends string,
  TSerializedCause extends JsonValue,
  TSerializedMeta extends SerializedBaseErrorMeta,
>
  extends Error, BaseErrorCore<TCode, TSerializedMeta> {
  cause: TSerializedCause;
}
