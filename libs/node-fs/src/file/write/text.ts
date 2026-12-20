import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { writeFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeWriteFileText({
  path,
  text,
}: {
  path: string;
  text: string;
}): AsyncDetailedResult<void, UnexpectedError<unknown, null>> {
  const details = {
    source: "@little-nebulae/cluster-node-fs/src/file/write/text.ts",
    input: { path, text },
  } satisfies ResultDetails;

  try {
    const data = await writeFile(path, text, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createDetailedSuccess({ data, details });
  } catch (error) {
    const operation = `write text to file at ${path}`;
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
