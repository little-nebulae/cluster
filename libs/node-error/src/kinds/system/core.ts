import type { AnyBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnyBaseErrorMetaSchema,
  BaseErrorCoreSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import type { NodeSystemErrorCode } from "@/kinds/system/code";

import { NodeSystemErrorCodeSchema } from "@/kinds/system/code";

const NodeSystemErrorCoreScope = scope({
  BaseErrorCore: BaseErrorCoreSchema,
  Code: NodeSystemErrorCodeSchema,
  Meta: AnyBaseErrorMetaSchema,
  "NodeSystemErrorCore<TCode extends Code, TMeta extends Meta>":
    "BaseErrorCore<TCode, TMeta>",
});
export const NodeSystemErrorCoreSchema = NodeSystemErrorCoreScope.resolve(
  "NodeSystemErrorCore",
);

export const AnyNodeSystemErrorCoreSchema = NodeSystemErrorCoreSchema(
  NodeSystemErrorCodeSchema,
  AnyBaseErrorMetaSchema,
);
export type AnyNodeSystemErrorCore = typeof AnyNodeSystemErrorCoreSchema.infer;

export interface NodeSystemErrorCore<
  TCode extends NodeSystemErrorCode,
  TMeta extends AnyBaseErrorMeta,
> extends AnyNodeSystemErrorCore {
  code: TCode;
  meta: TMeta;
}
