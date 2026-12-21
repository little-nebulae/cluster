import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";
import type { Sandbox } from "@vercel/sandbox";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";

export async function vercelSandboxStop(
  sandbox: Sandbox,
): AsyncDetailedResult<
  Awaited<ReturnType<Sandbox["stop"]>>,
  UnexpectedError<unknown, null>
> {
  const { name, persistent, status } = sandbox;
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/stop.ts",
    input: { sandbox: { name, persistent, status } },
  } satisfies ResultDetails;

  try {
    const data = await sandbox.stop();
    return createDetailedSuccess({ data, details });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `stop ${status} ${persistent ? "persistent" : "non-persistent"} sandbox named ${name}`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
