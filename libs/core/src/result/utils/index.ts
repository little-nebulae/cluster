import type { AnyBaseErrorCore } from "@/error/kinds/base/types";
import type { AsyncResult, Failure, Result, Success } from "@/result/types";

import { UnexpectedError } from "@/error/kinds/unexpected/class";

export function createSuccess<TData>(data: TData): Success<TData> {
  return { success: true, data };
}

export function createFailure<TError extends AnyBaseErrorCore>(
  error: TError,
): Failure<TError> {
  return { success: false, error };
}

export function unwrapResult<TData>(
  result: Result<TData, AnyBaseErrorCore>,
): TData {
  if (result.success) {
    return result.data;
  }

  const { error } = result;
  throw new UnexpectedError({
    message: error.message,
    cause: error,
    meta: null,
  });
}

export async function unwrapAsyncResult<TData>(
  asyncResult: AsyncResult<TData, AnyBaseErrorCore>,
): Promise<TData> {
  return unwrapResult(await asyncResult);
}
