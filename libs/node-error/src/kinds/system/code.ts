import type { ValueOf } from "type-fest";

import { scope, type } from "arktype";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export type NodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
export type NodeSystemErrorCode = ValueOf<NodeSystemErrorEnum>["CODE"];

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
