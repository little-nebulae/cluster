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

export async function vercelSandboxWriteFiles({
  sandbox,
  files,
}: {
  sandbox: Sandbox;
  files: { path: string; content: string | Uint8Array; mode?: number }[];
}): AsyncDetailedResult<void, UnexpectedError<unknown, null>> {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/fs/write-files.ts",
    input: { sandboxName: sandbox.name, files },
  } satisfies ResultDetails;

  try {
    const returned = await sandbox.writeFiles(files);
    return createDetailedSuccess({ details, data: returned });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `write ${files.length} to Vercel sandbox`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
