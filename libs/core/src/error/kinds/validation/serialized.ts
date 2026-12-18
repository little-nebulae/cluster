import { SerializedBaseErrorSchema } from "@/error/kinds/base/serialized";
import {
  ValidationErrorCodeSchema,
  ValidationErrorMetaSchema,
} from "@/error/kinds/validation/core";
import { JsonArraySchema } from "@/json/schemas";

export const SerializedValidationErrorSchema = SerializedBaseErrorSchema(
  ValidationErrorCodeSchema,
  JsonArraySchema,
  ValidationErrorMetaSchema,
);
export type SerializedValidationError =
  typeof SerializedValidationErrorSchema.infer;
