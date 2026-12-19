import type { ResultDetails } from "@little-nebulae/cluster-core";

import { createDetailedSuccess } from "@little-nebulae/cluster-core";

import type { SpawnChildProcessOptions } from "@/ops/spawn";

import { nodeSpawnChildProcess } from "@/ops/spawn";

export async function nodeRunCommand({
  command,
  args,
  cwd = process.cwd(),
  env = process.env,
}: SpawnChildProcessOptions) {
  const details = {
    source: "@little-nebulae/cluster-node-child-process/src/ops/run.ts",
    input: { command, args, cwd },
  } satisfies ResultDetails;

  const output = await nodeSpawnChildProcess({ command, args, cwd, env });
  return createDetailedSuccess({ details, data: output });
}
