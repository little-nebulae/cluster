import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  isError,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import {
  isNodeErrnoException,
  NodeSystemError,
} from "@little-nebulae/cluster-node-error";
import { realpath } from "node:fs/promises";
import { basename } from "node:path";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function resolveRealPath(
  path: string,
): AsyncDetailedResult<
  string,
  NodeSystemError<"NO_ENTRY", null> | UnexpectedError<unknown, null>
> {
  const details = {
    source: "@little-nebulae/cluster-node-fs/src/entry/resolve-real-path.ts",
    input: path,
  } satisfies ResultDetails;

  try {
    const realPath = await realpath(path, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createDetailedSuccess({ details, data: realPath });
  } catch (error) {
    const operation = `resolve the real path for ${path}`;
    if (isError(error) && isNodeErrnoException(error)) {
      if (NodeSystemError.isCause("NO_ENTRY", error)) {
        return createDetailedFailure({
          details,
          error: new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `the file ${basename(path)} does not exist`,
            }),
            shortCode: "NO_ENTRY",
            cause: error,
            meta: null,
          }),
        });
      }
    }
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
        meta: null,
      }),
    });
  }
}
