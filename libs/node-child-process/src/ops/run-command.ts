import type { SpawnChildProcessOptions } from "@/ops/spawn";

import { nodeSpawnChildProcess } from "@/ops/spawn";

export async function nodeRunCommand(options: SpawnChildProcessOptions) {
  const output = await nodeSpawnChildProcess(options);
  return output;
}
