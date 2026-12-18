import type { AnyBaseErrorMeta } from "@little-nebulae/cluster-core";
import type { ValueOf } from "type-fest";

import {
  AnyBaseErrorMetaSchema,
  BaseErrorCoreSchema,
} from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";
import { objectValues } from "ts-extras";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

// Code types
export type AnyNodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
export type AnyNodeSystemErrorCode = ValueOf<NodeSystemErrorEnum>["CODE"];

// Code schema
export const AnyNodeSystemErrorCodeSchema = type.enumerated(
  ...objectValues(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.CODE),
);

// Core schemas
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

// Core type
export interface NodeSystemErrorCore<
  TCode extends AnyNodeSystemErrorCode,
  TMeta extends AnyBaseErrorMeta,
> extends AnyNodeSystemErrorCore {
  code: TCode;
  meta: TMeta;
}
