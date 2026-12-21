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

export async function vercelSandboxDelete({
  sandbox,
  deleteOrphanSnapshots = false,
}: {
  sandbox: Sandbox;
  deleteOrphanSnapshots?: boolean;
}): AsyncDetailedResult<void, UnexpectedError<unknown, null>> {
  const { name, persistent, status } = sandbox;
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/delete.ts",
    input: { sandbox: { name, persistent, status } },
  } satisfies ResultDetails;

  try {
    const data = await sandbox.delete({ deleteOrphanSnapshots });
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
