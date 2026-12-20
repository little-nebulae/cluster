import type { JsonValue } from "type-fest";

import type {
  BaseErrorCore,
  BaseErrorMeta,
  SerializedBaseError,
  SerializedBaseErrorMeta,
} from "@/error/kinds/base/types";
import type { UnexpectedErrorCode } from "@/error/kinds/unexpected/code";

export type UnexpectedErrorCore = BaseErrorCore<
  UnexpectedErrorCode,
  BaseErrorMeta
>;

export type SerializedUnexpectedError = SerializedBaseError<
  UnexpectedErrorCode,
  JsonValue,
  SerializedBaseErrorMeta
>;
