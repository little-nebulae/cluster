import type { ValueOf } from "type-fest";

import { JsonValueSchema } from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";

import type { AnyNodeSystemErrorShortCode } from "@/kinds/system/code";
import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";

export interface NodeSystemErrorCause<
  TShortCode extends AnyNodeSystemErrorShortCode,
>
  extends NodeJS.ErrnoException {
  errno: NodeSystemErrorEnum[TShortCode]["ERRNO"];
}

export function isNodeErrnoException(
  error: Error,
): error is NodeJS.ErrnoException {
  return "errno" in error;
}

export function isNodeSystemErrorCause<
  TShortCode extends AnyNodeSystemErrorShortCode,
>(
  shortCode: TShortCode,
  exception: NodeJS.ErrnoException,
): exception is NodeSystemErrorCause<TShortCode> {
  return exception.errno === NODE_SYSTEM_ERROR_ENUM[shortCode]["ERRNO"];
}

const NodeErrnoExceptionScope = scope({
  "NodeErrnoException<TErrno extends number>": {
    "...": type.instanceOf(Error),
    "code?": "string",
    "errno?": "TErrno",
    "path?": "string",
    "syscall?": "string",
  },
  "SerializedNodeErrnoException<TErrno extends number>": {
    "...": "NodeErrnoException<TErrno>",
    "cause?": JsonValueSchema,
  },
});

export const NodeErrnoExceptionSchema =
  NodeErrnoExceptionScope.resolve("NodeErrnoException");

export const SerializedNodeErrnoExceptionSchema =
  NodeErrnoExceptionScope.resolve("SerializedNodeErrnoException");

export const AnySerializedNodeErrnoExceptionSchema =
  SerializedNodeErrnoExceptionSchema("number");
export type AnySerializedNodeErrnoException =
  typeof AnySerializedNodeErrnoExceptionSchema.infer;
