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

import { vercelSandboxCollectFinishedCommandProperties } from "@/lib/vercel-sandbox/utils/collect-properties";

export async function vercelSandboxCollectFinishedCommandOutput(
  command: CommandFinished,
): AsyncDetailedResult<string, UnexpectedError<unknown, null>> {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/cmd/collect/output.ts",
    input: vercelSandboxCollectFinishedCommandProperties(command),
  } satisfies ResultDetails;

  try {
    const output = await command.output("both");
    return createDetailedSuccess({ data: output, details });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: "collect finished command's output",
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
