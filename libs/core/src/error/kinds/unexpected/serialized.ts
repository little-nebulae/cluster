import {
  AnySerializedBaseErrorMetaSchema,
  SerializedBaseErrorSchema,
} from "@/error/kinds/base/serialized";
import { UnexpectedErrorCodeSchema } from "@/error/kinds/unexpected/core";
import { JsonValueSchema } from "@/json/schemas";

export const SerializedUnexpectedErrorSchema = SerializedBaseErrorSchema(
  UnexpectedErrorCodeSchema,
  JsonValueSchema,
  AnySerializedBaseErrorMetaSchema,
);
export type SerializedUnexpectedError =
  typeof SerializedUnexpectedErrorSchema.infer;
