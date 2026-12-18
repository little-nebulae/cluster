import { JsonValueSchema } from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";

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
