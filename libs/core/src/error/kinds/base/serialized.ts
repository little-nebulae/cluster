import type { JsonValue } from "@/json/types";

import { AnyBaseErrorCodeSchema } from "@/error/kinds/base/core";
import { ErrorObjectSchema } from "@/error/utils/error-object-schema";
import { JsonScope, JsonValueSchema } from "@/json/schemas";

export const AnySerializedBaseErrorMetaSchema =
  JsonScope.type("JsonObject | null");
export type AnySerializedBaseErrorMeta =
  typeof AnySerializedBaseErrorMetaSchema.infer;

export const SerializedBaseErrorSchema = JsonScope.generic(
  ["TCode", AnyBaseErrorCodeSchema],
  ["TSerializedCause", "JsonValue"],
  ["TSerializedMeta", AnySerializedBaseErrorMetaSchema],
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
