import type { AnyBaseErrorCore } from "@/error/kinds/base/core";

export interface Success<TData> {
  success: true;
  data: TData;
}

export interface Failure<TError extends AnyBaseErrorCore> {
  success: false;
  error: TError;
}

export type Result<TData, TError extends AnyBaseErrorCore> =
  | Success<TData>
  | Failure<TError>;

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
