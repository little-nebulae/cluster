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

import type { ChildProcessOutput, SpawnChildProcessOptions } from "@/ops/spawn";

import { nodeSpawnChildProcess } from "@/ops/spawn";

export async function nodeRunCommand({
  command,
  args,
  cwd = process.cwd(),
  env = process.env,
}: SpawnChildProcessOptions): AsyncDetailedResult<
  ChildProcessOutput,
  NodeSystemError<"NO_ENTRY", null> | UnexpectedError<unknown, null>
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
    if (isError(error) && isNodeErrnoException(error)) {
      if (NodeSystemError.isCause("NO_ENTRY", error)) {
        return createDetailedFailure({
          details,
          error: new NodeSystemError({
            message: composeErrorMessage({
              operation,
              // spawn reports ENOENT for both cases below.
              reason: `the executable ${command} was not found, or the working directory ${cwd} does not exist`,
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
