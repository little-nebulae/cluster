import type { ResultDetails } from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { realpath } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function resolveRealPath(path: string) {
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
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      }),
    });
  }
}
