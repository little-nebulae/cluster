import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";
import type { CommandFinished } from "@vercel/sandbox";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";

export async function vercelSandboxCollectFinishedCommandStderr(
  command: CommandFinished,
): AsyncDetailedResult<string, UnexpectedError<unknown, null>> {
  const { exitCode, durationMs, cmdId, cwd, startedAt } = command;
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/cmd/collect/stderr.ts",
    input: { exitCode, durationMs, cmdId, cwd, startedAt },
  } satisfies ResultDetails;

  try {
    const stderr = await command.stderr();
    return createDetailedSuccess({ data: stderr, details });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: "collect finished command's stderr",
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
