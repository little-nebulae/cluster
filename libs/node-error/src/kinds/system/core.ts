import type { AnyBaseErrorMeta } from "@little-nebulae/cluster-core";
import type { ValueOf } from "type-fest";

import {
  AnyBaseErrorMetaSchema,
  BaseErrorCoreSchema,
} from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";

// Constants
export const NODE_SYSTEM_ERROR_ENUM = {
  PERMISSION_DENIED: {
    CODE: "NODE_PERMISSION_DENIED_SYSTEM_ERROR",
    ERRNO: -1,
  },
  NO_ENTRY: {
    CODE: "NODE_NO_ENTRY_SYSTEM_ERROR",
    ERRNO: -2,
  },
  ACCESS_DENIED: {
    CODE: "NODE_ACCESS_DENIED_SYSTEM_ERROR",
    ERRNO: -13,
  },
  ALREADY_EXISTED: {
    CODE: "NODE_ALREADY_EXISTED_SYSTEM_ERROR",
    ERRNO: -17,
  },
  NOT_DIRECTORY: {
    CODE: "NODE_NOT_DIRECTORY_SYSTEM_ERROR",
    ERRNO: -20,
  },
  IS_DIRECTORY: {
    CODE: "NODE_IS_DIRECTORY_SYSTEM_ERROR",
    ERRNO: -21,
  },
  FILE_TOO_BIG: {
    CODE: "NODE_FILE_TOO_BIG_SYSTEM_ERROR",
    ERRNO: -27,
  },
  NAME_TOO_LONG: {
    CODE: "NODE_NAME_TOO_LONG_SYSTEM_ERROR",
    ERRNO: -36,
  },
  OVERFLOW: {
    CODE: "NODE_OVERFLOW_SYSTEM_ERROR",
    ERRNO: -75,
  },
} as const satisfies Record<
  Uppercase<string>,
  { CODE: `NODE_${Uppercase<string>}_SYSTEM_ERROR`; ERRNO: number }
>;
export type NodeSystemErrorEnum = typeof NODE_SYSTEM_ERROR_ENUM;

// Short code types
export type AnyNodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
export type NodeSystemErrorShortCode<
  TShortCode extends AnyNodeSystemErrorShortCode,
> = Extract<TShortCode, AnyNodeSystemErrorShortCode>;

// Code types
export type AnyNodeSystemErrorCode = ValueOf<NodeSystemErrorEnum>["CODE"];
export type NodeSystemErrorCode<TCode extends AnyNodeSystemErrorCode> = Extract<
  TCode,
  AnyNodeSystemErrorCode
>;

// Code schemas
const NodeSystemErrorCodeScope = scope({
  AnyCode: type.enumerated(
    ...Object.values(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.CODE),
  ),
  "Code<TCode extends AnyCode>": "Extract<TCode, AnyCode>",
});
export const AnyNodeSystemErrorCodeSchema =
  NodeSystemErrorCodeScope.resolve("AnyCode");
export const NodeSystemErrorCodeSchema =
  NodeSystemErrorCodeScope.resolve("Code");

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
