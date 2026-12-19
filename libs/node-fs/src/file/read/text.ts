import type { ResultDetails } from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { readFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeReadFileText(path: string) {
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
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `read file's text at ${path}`,
        }),
        cause: error,
      }),
    });
  }
}
