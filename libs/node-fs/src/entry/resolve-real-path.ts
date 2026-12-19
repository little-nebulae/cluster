import { realpath } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function resolveRealPath(path: string) {
  const realPath = await realpath(path, {
    encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
  });
  return realPath;
}
