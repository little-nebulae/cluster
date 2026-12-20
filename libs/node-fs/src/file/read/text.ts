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
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeReadFileText(
  path: string,
): AsyncDetailedResult<
  string,
  NodeSystemError<"NO_ENTRY", null> | UnexpectedError<unknown, null>
> {
  const details = {
    source: "@little-nebulae/cluster-node-fs/src/file/read/text.ts",
    input: path,
  } satisfies ResultDetails;

  try {
    const text = await readFile(path, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createDetailedSuccess({ data: text, details });
  } catch (error) {
    const operation = `read file's text at ${path}`;
    if (isError(error) && isNodeErrnoException(error)) {
      if (NodeSystemError.isCause("NO_ENTRY", error)) {
        return createDetailedFailure({
          details,
          error: new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `the file ${basename(path)} or a directory component in ${path} does not exist or is a dangling symbolic link`,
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
