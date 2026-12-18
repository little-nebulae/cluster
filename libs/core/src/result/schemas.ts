import { scope } from "arktype";

import { AnyBaseErrorCoreSchema } from "@/error/kinds/base/core";

export const ResultScope = scope({
  AnyBaseErrorCore: AnyBaseErrorCoreSchema,
  "Success<TData>": {
    success: "true",
    data: "TData",
  },
  "Failure<TError extends AnyBaseErrorCore>": {
    success: "false",
    error: "TError",
  },
  "Result<TData, TError extends AnyBaseErrorCore>":
    "Success<TData> | Failure<TError>",
  ResultDetails: {
    source: "string",
    "input?": "unknown",
    "children?": "DetailedResult<unknown, AnyBaseErrorCore>[]",
  },
  "DetailedSuccess<TData>": {
    "...": "Success<TData>",
    details: "ResultDetails",
  },
  "DetailedFailure<TError extends AnyBaseErrorCore>": {
    "...": "Failure<TError>",
    details: "ResultDetails",
  },
  "DetailedResult<TData, TError extends AnyBaseErrorCore>":
    "DetailedSuccess<TData> | DetailedFailure<TError>",
});
