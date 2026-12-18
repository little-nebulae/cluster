import { SerializedBaseErrorSchema } from "@/error/kinds/base/serialized";
import {
  ValidationErrorCodeSchema,
  ValidationErrorMetaSchema,
} from "@/error/kinds/validation/core";
import { JsonValueSchema } from "@/json/schemas";

export const SerializedValidationErrorSchema = SerializedBaseErrorSchema(
  ValidationErrorCodeSchema,
  JsonValueSchema,
  ValidationErrorMetaSchema,
);
export type SerializedValidationError =
  typeof SerializedValidationErrorSchema.infer;
