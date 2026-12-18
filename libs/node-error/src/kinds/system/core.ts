import type { AnyBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnyBaseErrorMetaSchema,
  BaseErrorCoreSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import { NodeSystemErrorCodeSchema } from "@/kinds/system/code";

const $ = scope({
  BaseErrorCore: BaseErrorCoreSchema,
  Code: NodeSystemErrorCodeSchema,
  Meta: AnyBaseErrorMetaSchema,
  "NodeSystemErrorCore<tMeta extends Meta>": "BaseErrorCore<Code, tMeta>",
});
export const NodeSystemErrorCoreSchema = $.resolve("NodeSystemErrorCore");

export const AnyNodeSystemErrorCoreSchema = NodeSystemErrorCoreSchema(
  AnyBaseErrorMetaSchema,
);
export type AnyNodeSystemErrorCore = typeof AnyNodeSystemErrorCoreSchema.infer;

export interface NodeSystemErrorCore<
  TMeta extends AnyBaseErrorMeta,
> extends AnyNodeSystemErrorCore {
  meta: TMeta;
}
