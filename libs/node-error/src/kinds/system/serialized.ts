import type { AnySerializedBaseErrorMeta } from "@little-nebulae/cluster-core";
import type { Simplify } from "type-fest";

import {
  AnySerializedBaseErrorMetaSchema,
  JsonValueSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { type } from "arktype";
import { objectValues } from "ts-extras";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";
import type { AnyNodeSystemErrorShortCode } from "@/kinds/system/core";

import { NODE_SYSTEM_ERROR_ENUM } from "@/kinds/system/constants";
import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/core";
import { NodeErrnoExceptionSchema } from "@/utils/errno-exception";

export const AnySerializedNodeSystemErrorCauseSchema = type({
  "...": NodeErrnoExceptionSchema,
  errno: type.enumerated(
    ...objectValues(NODE_SYSTEM_ERROR_ENUM).map((ERROR) => ERROR.ERRNO),
  ),
  cause: JsonValueSchema,
});
export type AnySerializedNodeSystemErrorCause =
  typeof AnySerializedNodeSystemErrorCauseSchema.infer;

export const AnySerializedNodeSystemErrorSchema = SerializedBaseErrorSchema(
  AnyNodeSystemErrorCodeSchema,
  AnySerializedNodeSystemErrorCauseSchema,
  AnySerializedBaseErrorMetaSchema,
);
export type AnySerializedNodeSystemError =
  typeof AnySerializedNodeSystemErrorSchema.infer;

export interface SerializedNodeSystemErrorCause<
  TShortCode extends AnyNodeSystemErrorShortCode,
> extends AnySerializedNodeSystemErrorCause {
  errno: NodeSystemErrorEnum[TShortCode]["ERRNO"];
}

export interface SerializedNodeSystemError<
  TShortCode extends AnyNodeSystemErrorShortCode,
  TSerializedMeta extends AnySerializedBaseErrorMeta,
> extends AnySerializedNodeSystemError {
  code: NodeSystemErrorEnum[TShortCode]["CODE"];
  cause: Simplify<SerializedNodeSystemErrorCause<TShortCode>>;
  meta: TSerializedMeta;
}
