import type { ValueOf } from "type-fest";

import { scope, type } from "arktype";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export type AnyNodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
export type NodeSystemErrorShortCode<
  TShortCode extends AnyNodeSystemErrorShortCode,
> = Extract<TShortCode, AnyNodeSystemErrorShortCode>;

export type AnyNodeSystemErrorCode = ValueOf<NodeSystemErrorEnum>["CODE"];
export type NodeSystemErrorCode<TCode extends AnyNodeSystemErrorCode> = Extract<
  TCode,
  AnyNodeSystemErrorCode
>;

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
