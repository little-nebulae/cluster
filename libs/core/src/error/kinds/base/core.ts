import { type } from "arktype";

export const AnyBaseErrorCodeSchema = type("string.nonblank");

export const AnyBaseErrorMetaSchema = type("Record<string, unknown> | null");
export type AnyBaseErrorMeta = typeof AnyBaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["TCode", AnyBaseErrorCodeSchema],
  ["TMeta", AnyBaseErrorMetaSchema],
)({
  code: "TCode",
  message: "string",
  meta: "TMeta",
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
