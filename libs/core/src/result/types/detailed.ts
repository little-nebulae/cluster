import type { AnyBaseErrorCore } from "@/error/kinds/base/types";
import type { Failure, Success } from "@/result/types";

export interface PerformanceDetails {
  start: number;
  end: number;
  duration: number;
}

export interface ResultDetails {
  source: string;
  input?: unknown;
  perf?: PerformanceDetails;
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

export type AsyncDetailedResult<
  TData,
  TError extends AnyBaseErrorCore,
> = Promise<DetailedResult<TData, TError>>;
