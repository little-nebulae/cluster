import type { AnyBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnyBaseErrorMetaSchema,
  BaseErrorCoreSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import type { AnyNodeSystemErrorCode } from "@/kinds/system/code";

import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/code";

const NodeSystemErrorCoreScope = scope({
  BaseErrorCore: BaseErrorCoreSchema,
  AnyCode: AnyNodeSystemErrorCodeSchema,
  AnyMeta: AnyBaseErrorMetaSchema,
  "NodeSystemErrorCore<TCode extends AnyCode, TMeta extends AnyMeta>":
    "BaseErrorCore<TCode, TMeta>",
});
export const NodeSystemErrorCoreSchema = NodeSystemErrorCoreScope.resolve(
  "NodeSystemErrorCore",
);

export const AnyNodeSystemErrorCoreSchema = NodeSystemErrorCoreSchema(
  AnyNodeSystemErrorCodeSchema,
  AnyBaseErrorMetaSchema,
);
export type AnyNodeSystemErrorCore = typeof AnyNodeSystemErrorCoreSchema.infer;

export interface NodeSystemErrorCore<
  TCode extends AnyNodeSystemErrorCode,
  TMeta extends AnyBaseErrorMeta,
> extends AnyNodeSystemErrorCore {
  code: TCode;
  meta: TMeta;
}
