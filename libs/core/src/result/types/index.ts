import type { AnyBaseErrorCore } from "@/error/kinds/base/types";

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

export type AsyncResult<TData, TError extends AnyBaseErrorCore> = Promise<
  Result<TData, TError>
>;
