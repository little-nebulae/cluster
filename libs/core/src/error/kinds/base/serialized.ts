import type { JsonValue } from "@/json/types";

import { AnyBaseErrorCodeSchema } from "@/error/kinds/base/core";
import { ErrorObjectSchema } from "@/error/utils/error-object-schema";
import {
  JsonObjectConstraint,
  JsonScope,
  JsonValueSchema,
} from "@/json/schemas";

export const AnySerializedBaseErrorMetaSchema =
  JsonScope.type("JsonObject | null");
export type AnySerializedBaseErrorMeta =
  typeof AnySerializedBaseErrorMetaSchema.infer;

// This exists because AnySerializedBaseErrorMetaSchema cannot be used as a generic constraint
export const AnySerializedBaseErrorMetaConstraint =
  JsonObjectConstraint.or("null");

export const SerializedBaseErrorSchema = JsonScope.generic(
  ["TCode", AnyBaseErrorCodeSchema],
  ["TSerializedCause", "JsonValue"],
  ["TSerializedMeta", AnySerializedBaseErrorMetaConstraint],
)({
  "...": ErrorObjectSchema,
  code: "TCode",
  cause: "TSerializedCause",
  meta: "TSerializedMeta",
});

export const AnySerializedBaseErrorSchema = SerializedBaseErrorSchema(
  AnyBaseErrorCodeSchema,
  JsonValueSchema,
  AnySerializedBaseErrorMetaSchema,
);
export type AnySerializedBaseError = typeof AnySerializedBaseErrorSchema.infer;

export interface SerializedBaseError<
  TCode extends string,
  TCause extends JsonValue,
  TMeta extends AnySerializedBaseErrorMeta,
> extends AnySerializedBaseError {
  code: TCode;
  cause: TCause;
  meta: TMeta;
}
