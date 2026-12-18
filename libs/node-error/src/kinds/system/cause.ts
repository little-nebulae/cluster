import type { ValueOf } from "type-fest";

import { JsonValueSchema } from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

export interface NodeSystemErrorCause<
  TErrno extends ValueOf<NodeSystemErrorEnum>["ERRNO"],
>
  extends NodeJS.ErrnoException {
  errno: TErrno;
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
