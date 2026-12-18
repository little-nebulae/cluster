import { type } from "arktype";

import { BaseErrorCoreSchema } from "@/error/kinds/base/core";
import { AnySerializedBaseErrorMetaSchema } from "@/error/kinds/base/serialized";

export const UNEXPECTED_ERROR_CODE = "UNEXPECTED_ERROR";
export type UnexpectedErrorCode = typeof UNEXPECTED_ERROR_CODE;
export const UnexpectedErrorCodeSchema = type.unit(UNEXPECTED_ERROR_CODE);

export const UnexpectedErrorCoreSchema = BaseErrorCoreSchema(
  UnexpectedErrorCodeSchema,
  AnySerializedBaseErrorMetaSchema,
);
export type UnexpectedErrorCore = typeof UnexpectedErrorCoreSchema.infer;
