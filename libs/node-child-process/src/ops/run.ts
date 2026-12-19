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

import type { ChildProcessOutput, SpawnChildProcessOptions } from "@/ops/spawn";

import { nodeSpawnChildProcess } from "@/ops/spawn";

export async function nodeRunCommand({
  command,
  args,
  cwd = process.cwd(),
  env = process.env,
}: SpawnChildProcessOptions): AsyncDetailedResult<
  ChildProcessOutput,
  UnexpectedError
> {
  const details = {
    source: "@little-nebulae/cluster-node-child-process/src/ops/run.ts",
    input: { command, args, cwd },
  } satisfies ResultDetails;

  try {
    const output = await nodeSpawnChildProcess({ command, args, cwd, env });
    return createDetailedSuccess({ details, data: output });
  } catch (error) {
    const operation = `run command ${[command, ...args].join(" ")} in ${cwd}`;
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      }),
    });
  }
}
