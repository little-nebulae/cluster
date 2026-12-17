import { type } from "arktype";

import type { JsonValue } from "@/json/types";

import { AnyBaseErrorCodeSchema } from "@/error/kinds/base/code";
import { JsonScope } from "@/json/schemas";

export const AnySerializedBaseErrorMetaSchema =
  JsonScope.type("JsonObject | null");
export type AnySerializedBaseErrorMeta =
  typeof AnySerializedBaseErrorMetaSchema.infer;

export const SerializedBaseErrorSchema = JsonScope.generic(
  ["tCode", AnyBaseErrorCodeSchema],
  ["tCause", "JsonValue"],
  ["tMeta", AnySerializedBaseErrorMetaSchema],
)({
  "...": type.instanceOf(Error),
  code: "tCode",
  cause: "tCause",
  meta: "tMeta",
});

export const AnySerializedBaseErrorSchema = SerializedBaseErrorSchema(
  AnyBaseErrorCodeSchema,
  JsonScope.resolve("JsonValue"),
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
