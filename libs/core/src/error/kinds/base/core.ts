import { type } from "arktype";

export const AnyBaseErrorCodeSchema = type("string.nonblank");

export type AnyBaseErrorMeta = Record<string, unknown> | null;
// Don't use Record<string, unknown> as a generic constraint
// Because ArkType doesn't allow named props to be assigned
export const AnyBaseErrorMetaSchema =
  type("object | null").as<AnyBaseErrorMeta>();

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
