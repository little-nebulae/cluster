import type { AnyBaseErrorCore } from "@/error/kinds/base/core";
import type {
  DetailedFailure,
  DetailedResult,
  DetailedSuccess,
  ResultDetails,
} from "@/result/types/detailed";

import { UnexpectedError } from "@/error/kinds/unexpected/class";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: ResultDetails;
}): DetailedSuccess<TData> {
  return { success: true, data, details };
}

export function createDetailedFailure<TError extends AnyBaseErrorCore>({
  error,
  details,
}: {
  error: TError;
  details: ResultDetails;
}): DetailedFailure<TError> {
  return { success: false, error, details };
}

export function unwrapDetailedResult<TData>(
  result: DetailedResult<TData, AnyBaseErrorCore>,
): { data: TData; details: ResultDetails } {
  if (result.success) {
    const { data, details } = result;
    return { data, details };
  }

  const { error } = result;
  throw new UnexpectedError({
    message: error.message,
    cause: error,
  });
}
