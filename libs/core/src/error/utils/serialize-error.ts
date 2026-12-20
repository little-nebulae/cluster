import type { Options, ErrorObject } from "serialize-error";

import { serializeError } from "serialize-error";

export type SerializeUnknownErrorOptions = Options;
export type UnknownErrorObject = ErrorObject;

export const DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM = {
  MAX_DEPTH: 50,
  USE_TO_JSON: true,
} as const;

export function serializeUnknownError(
  error: unknown,
  {
    maxDepth = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.MAX_DEPTH,
    useToJSON = DEFAULT_SERIALIZE_UNKNOWN_ERROR_OPTION_ENUM.USE_TO_JSON,
  }: SerializeUnknownErrorOptions = {},
): UnknownErrorObject {
  const errorObject = serializeError(error, { maxDepth, useToJSON });
  return errorObject;
}
