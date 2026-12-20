import type {
  BaseErrorCore,
  SerializedBaseError,
  SerializedBaseErrorMeta,
} from "@/error/kinds/base/types";
import type { UnexpectedErrorCode } from "@/error/kinds/unexpected/code";
import type { UnknownErrorObject } from "@/error/utils/serialize-error";

export type UnexpectedErrorCore = BaseErrorCore<
  UnexpectedErrorCode,
  SerializedBaseErrorMeta
>;

export type SerializedUnexpectedError = SerializedBaseError<
  UnexpectedErrorCode,
  UnknownErrorObject,
  SerializedBaseErrorMeta
>;
