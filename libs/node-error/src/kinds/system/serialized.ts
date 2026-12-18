import type { AnySerializedBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnySerializedBaseErrorMetaSchema,
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";

import type {
  AnyNodeSystemErrorCode,
  AnyNodeSystemErrorShortCode,
  NodeSystemErrorEnum,
} from "@/kinds/system/core";

import {
  AnyNodeSystemErrorCodeSchema,
  NODE_SYSTEM_ERROR_ENUM,
} from "@/kinds/system/core";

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

const SerializedNodeSystemErrorScope = scope({
  SerializedBaseError: SerializedBaseErrorSchema,
  AnyCode: AnyNodeSystemErrorCodeSchema,
  AnySerializedCause: AnySerializedNodeErrnoExceptionSchema,
  AnySerializedMeta: AnySerializedBaseErrorMetaSchema,
  "SerializedNodeSystemError<TCode extends AnyCode, TCause extends AnySerializedCause, TMeta extends AnySerializedMeta>":
    "SerializedBaseError<TCode, TCause, TMeta>",
});
export const SerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorScope.resolve("SerializedNodeSystemError");

export const AnySerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorSchema(
    AnyNodeSystemErrorCodeSchema,
    AnySerializedNodeErrnoExceptionSchema,
    AnySerializedBaseErrorMetaSchema,
  );
export type AnySerializedNodeSystemError =
  typeof AnySerializedNodeSystemErrorSchema.infer;

export interface SerializedNodeSystemError<
  TCode extends AnyNodeSystemErrorCode,
  TSerializedCause extends AnySerializedNodeErrnoException,
  TSerializedMeta extends AnySerializedBaseErrorMeta,
> extends AnySerializedNodeSystemError {
  code: TCode;
  cause: TSerializedCause;
  meta: TSerializedMeta;
}
