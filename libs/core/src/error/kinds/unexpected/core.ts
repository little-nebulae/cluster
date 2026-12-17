import { BaseErrorCoreSchema } from "@/error/kinds/base/core";
import { AnySerializedBaseErrorMetaSchema } from "@/error/kinds/base/serialized";
import { UnexpectedErrorCodeSchema } from "@/error/kinds/unexpected/code";

export const UnexpectedErrorCoreSchema = BaseErrorCoreSchema(
  UnexpectedErrorCodeSchema,
  AnySerializedBaseErrorMetaSchema,
);
export type UnexpectedErrorCore = typeof UnexpectedErrorCoreSchema.infer;
