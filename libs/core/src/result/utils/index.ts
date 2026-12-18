import type { AnyBaseErrorCore } from "@/error/kinds/base/core";
import type { Failure, Success } from "@/result/types";

export function createSuccess<TData>(data: TData): Success<TData> {
  return { success: true, data };
}

export function createFailure<TError extends AnyBaseErrorCore>(
  error: TError,
): Failure<TError> {
  return { success: false, error };
}
