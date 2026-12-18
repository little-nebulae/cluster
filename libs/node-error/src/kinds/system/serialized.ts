import type { AnySerializedBaseErrorMeta } from "@little-nebulae/cluster-core";
import type { ValueOf } from "type-fest";

import {
  AnySerializedBaseErrorMetaSchema,
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";
import { objectValues } from "ts-extras";

import type {
  AnyNodeSystemErrorCode,
  AnyNodeSystemErrorShortCode,
  NodeSystemErrorEnum,
} from "@/kinds/system/core";

import {
  AnyNodeSystemErrorCodeSchema,
  NODE_SYSTEM_ERROR_ENUM,
} from "@/kinds/system/core";

// Errno exception
export function isNodeErrnoException(
  error: Error,
): error is NodeJS.ErrnoException {
  return "errno" in error;
}

export const NodeErrnoExceptionSchema = type
  .declare<NodeJS.ErrnoException>()
  .type({
    name: "string",
    message: "string",
    "cause?": "unknown",
    "stack?": "string",
    "code?": "string",
    "errno?": "number",
    "path?": "string",
    "syscall?": "string",
  });

// Errno
export type AnyNodeSystemErrorErrno = ValueOf<NodeSystemErrorEnum>["ERRNO"];
export const AnyNodeSystemErrorErrnoSchema = type.enumerated(
  ...objectValues(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.ERRNO),
);

export interface NodeSystemErrorCause<
  TShortCode extends AnyNodeSystemErrorShortCode,
>
  extends NodeJS.ErrnoException {
  errno: NodeSystemErrorEnum[TShortCode]["ERRNO"];
}

export function isNodeSystemErrorCause<
  TShortCode extends AnyNodeSystemErrorShortCode,
>(
  shortCode: TShortCode,
  exception: NodeJS.ErrnoException,
): exception is NodeSystemErrorCause<TShortCode> {
  return exception.errno === NODE_SYSTEM_ERROR_ENUM[shortCode]["ERRNO"];
}

const NodeSystemErrorCauseScope = scope({
  AnyErrno: AnyNodeSystemErrorErrnoSchema,
  "NodeSystemErrorCause<TErrno extends AnyErrno>": {
    "...": NodeErrnoExceptionSchema,
    errno: "TErrno",
  },
  AnyNodeSystemErrorCause: "NodeSystemErrorCause<AnyErrno>",
  "SerializedNodeSystemErrorCause<TErrno extends AnyErrno>": {
    "...": "NodeSystemErrorCause<TErrno>",
    cause: JsonValueSchema,
  },
  AnySerializedNodeSystemErrorCause: "SerializedNodeSystemErrorCause<AnyErrno>",
});

export const NodeSystemErrorCauseSchema = NodeSystemErrorCauseScope.resolve(
  "NodeSystemErrorCause",
);

export const AnyNodeSystemErrorCauseSchema = NodeSystemErrorCauseScope.resolve(
  "AnyNodeSystemErrorCause",
);
export type AnyNodeSystemErrorCause =
  typeof AnyNodeSystemErrorCauseSchema.infer;

export const SerializedNodeSystemErrorCause = NodeSystemErrorCauseScope.resolve(
  "SerializedNodeSystemErrorCause",
);

export const AnySerializedNodeSystemErrorCauseSchema =
  NodeSystemErrorCauseScope.resolve("AnySerializedNodeSystemErrorCause");
export type AnySerializedNodeSystemErrorCause =
  typeof AnySerializedNodeSystemErrorCauseSchema.infer;

const SerializedNodeSystemErrorScope = scope({
  SerializedBaseError: SerializedBaseErrorSchema,
  AnyCode: AnyNodeSystemErrorCodeSchema,
  AnySerializedCause: AnySerializedNodeSystemErrorCauseSchema,
  AnySerializedMeta: AnySerializedBaseErrorMetaSchema,
  "SerializedNodeSystemError<TCode extends AnyCode, TCause extends AnySerializedCause, TMeta extends AnySerializedMeta>":
    "SerializedBaseError<TCode, TCause, TMeta>",
  AnySerializedNodeSystemError:
    "SerializedNodeSystemError<AnyCode, AnySerializedCause, AnySerializedMeta>",
});
export const SerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorScope.resolve("SerializedNodeSystemError");

export const AnySerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorScope.resolve("AnySerializedNodeSystemError");
export type AnySerializedNodeSystemError =
  typeof AnySerializedNodeSystemErrorSchema.infer;

export interface SerializedNodeSystemError<
  TCode extends AnyNodeSystemErrorCode,
  TSerializedCause extends AnySerializedNodeSystemErrorCause,
  TSerializedMeta extends AnySerializedBaseErrorMeta,
> extends AnySerializedNodeSystemError {
  code: TCode;
  cause: TSerializedCause;
  meta: TSerializedMeta;
}
