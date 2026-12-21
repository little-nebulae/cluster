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

export async function vercelSandboxMakeDirectory({
  sandbox,
  path,
  recursive = true,
}: {
  sandbox: Sandbox;
  path: string;
  recursive?: boolean;
}): AsyncDetailedResult<string | undefined, UnexpectedError<unknown, null>> {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/fs/make-directory.ts",
    input: { sandboxName: sandbox.name, path, recursive },
  } satisfies ResultDetails;

  try {
    const createdPath = await sandbox.fs.mkdir(path, { recursive });
    return createDetailedSuccess({ details, data: createdPath });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `make ${path} directory ${recursive ? "recursively" : "non-recursively"} in ${details.input.sandboxName} sandbox`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
