import type { ResultDetails } from "@little-nebulae/cluster-core";

import { createDetailedSuccess } from "@little-nebulae/cluster-core";
import { realpath } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function resolveRealPath(path: string) {
  const details = {
    source: "@little-nebulae/cluster-node-fs/src/entry/resolve-real-path.ts",
    input: path,
  } satisfies ResultDetails;

  const realPath = await realpath(path, {
    encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
  });
  return createDetailedSuccess({ details, data: realPath });
}
