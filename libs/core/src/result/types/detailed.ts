import type { AnyBaseErrorCore } from "@/error/kinds/base/core";
import type { Failure, Success } from "@/result/types";

export interface ResultDetails {
  source: string;
  input?: unknown;
  children?: DetailedResult<unknown, AnyBaseErrorCore>[];
}

export interface DetailedSuccess<TData> extends Success<TData> {
  details: ResultDetails;
}

export interface DetailedFailure<
  TError extends AnyBaseErrorCore,
> extends Failure<TError> {
  details: ResultDetails;
}

export type DetailedResult<TData, TError extends AnyBaseErrorCore> =
  | DetailedSuccess<TData>
  | DetailedFailure<TError>;
