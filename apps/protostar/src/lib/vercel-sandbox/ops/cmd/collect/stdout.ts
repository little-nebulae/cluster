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

export async function vercelSandboxCollectFinishedCommandStdout(
  command: CommandFinished,
): AsyncDetailedResult<string, UnexpectedError<unknown, null>> {
  const { exitCode, durationMs, cmdId, cwd, startedAt } = command;
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/cmd/collect/stdout.ts",
    input: { exitCode, durationMs, cmdId, cwd, startedAt },
  } satisfies ResultDetails;

  try {
    const stdout = await command.stdout();
    return createDetailedSuccess({ data: stdout, details });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: "collect finished command's stdout",
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
