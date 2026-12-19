import type { ResultDetails } from "@little-nebulae/cluster-core";

import { createDetailedSuccess } from "@little-nebulae/cluster-core";
import { writeFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeWriteFileText({
  path,
  text,
}: {
  path: string;
  text: string;
}) {
  const details = {
    source: "@little-nebulae/cluster-node-fs/src/file/read/text.ts",
    input: { path, text },
  } satisfies ResultDetails;

  const data = await writeFile(path, text, {
    encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
  });
  return createDetailedSuccess({ data, details });
}
