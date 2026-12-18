import type { ValueOf } from "type-fest";

import { type } from "arktype";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export type NodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
export type NodeSystemErrorCode = ValueOf<NodeSystemErrorEnum>["CODE"];

export const NodeSystemErrorCodeSchema = type.enumerated(
  ...Object.values(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.CODE),
);
