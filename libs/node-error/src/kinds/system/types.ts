import type {
  BaseErrorCore,
  BaseErrorMeta,
  SerializedBaseError,
  SerializedBaseErrorMeta,
  UnknownErrorObject,
} from "@little-nebulae/cluster-core";
import type { Except } from "type-fest";

import type { NodeSystemErrorEnum } from "@/kinds/system/constants";

// Codes
export type NodeSystemErrorShortCode = keyof NodeSystemErrorEnum;

export type NodeSystemErrorCode<TShortCode extends NodeSystemErrorShortCode> =
  NodeSystemErrorEnum[TShortCode]["CODE"];

// Core
export type NodeSystemErrorCore<TShortCode extends NodeSystemErrorShortCode> =
  BaseErrorCore<NodeSystemErrorCode<TShortCode>, BaseErrorMeta>;

// Cause
export interface NodeSystemErrorCause<
  TShortCode extends NodeSystemErrorShortCode,
>
  extends NodeJS.ErrnoException {
  errno: NodeSystemErrorEnum[TShortCode]["ERRNO"];
}

// Serialized
export type SerializedNodeSystemErrorCause<
  TShortCode extends NodeSystemErrorShortCode,
> = Except<NodeSystemErrorCause<TShortCode>, "cause"> & {
  cause: UnknownErrorObject;
};

export type SerializedNodeSystemError<
  TShortCode extends NodeSystemErrorShortCode,
  TSerializedMeta extends SerializedBaseErrorMeta,
> = SerializedBaseError<
  NodeSystemErrorCode<TShortCode>,
  SerializedNodeSystemErrorCause<TShortCode>,
  TSerializedMeta
>;
