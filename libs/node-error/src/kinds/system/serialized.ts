import type { AnySerializedBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnySerializedBaseErrorMetaSchema,
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope, type } from "arktype";
import { objectValues } from "ts-extras";

import type { AnyNodeSystemErrorCode } from "@/kinds/system/core";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";
import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/core";
import { NodeErrnoExceptionSchema } from "@/utils/errno-exception";

export const AnyNodeSystemErrorCauseSchema = type({
  "...": NodeErrnoExceptionSchema,
  errno: type.enumerated(
    ...objectValues(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.ERRNO),
  ),
});
export type AnyNodeSystemErrorCause =
  typeof AnyNodeSystemErrorCauseSchema.infer;

export const AnySerializedNodeSystemErrorCauseSchema = type({
  "...": AnyNodeSystemErrorCauseSchema,
  cause: JsonValueSchema,
});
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
