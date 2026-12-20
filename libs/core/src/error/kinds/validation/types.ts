import type { JsonArray } from "type-fest";

import type {
  BaseErrorCore,
  SerializedBaseError,
} from "@/error/kinds/base/types";
import type { ValidationErrorCode } from "@/error/kinds/validation/code";

export type ValidationErrorMeta = {
  issues: Record<string, string[]>;
  count: number;
};

export type ValidationErrorCore = BaseErrorCore<
  ValidationErrorCode,
  ValidationErrorMeta
>;

export type SerializedValidationError = SerializedBaseError<
  ValidationErrorCode,
  JsonArray,
  ValidationErrorMeta
>;
