import type { AnySerializedBaseErrorMeta } from "@little-nebulae/cluster-core";

import {
  AnySerializedBaseErrorMetaSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import type { AnySerializedNodeErrnoException } from "@/kinds/system/cause";
import type { AnyNodeSystemErrorCode } from "@/kinds/system/code";

import { AnySerializedNodeErrnoExceptionSchema } from "@/kinds/system/cause";
import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/code";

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
