import { type } from "arktype";

import { AnyBaseErrorCodeSchema } from "@/error/kinds/base/code";

export const AnyBaseErrorMetaSchema = type("Record<string, unknown> | null");
export type AnyBaseErrorMeta = typeof AnyBaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", AnyBaseErrorCodeSchema],
  ["tMeta", AnyBaseErrorMetaSchema],
)({
  code: "tCode",
  message: "string",
  meta: "tMeta",
});

export const AnyBaseErrorCoreSchema = BaseErrorCoreSchema(
  AnyBaseErrorCodeSchema,
  AnyBaseErrorMetaSchema,
);
export type AnyBaseErrorCore = typeof AnyBaseErrorCoreSchema.infer;

export interface BaseErrorCore<
  TCode extends string,
  TMeta extends AnyBaseErrorMeta,
> extends AnyBaseErrorCore {
  code: TCode;
  meta: TMeta;
}
