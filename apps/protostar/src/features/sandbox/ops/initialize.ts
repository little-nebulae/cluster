import type { ResultDetails } from "@little-nebulae/cluster-core";

import { createDetailedFailure } from "@little-nebulae/cluster-core";

import { SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH } from "@/features/sandbox/constants";
import { vercelSandboxCreate } from "@/lib/vercel-sandbox/ops/create";
import { vercelSandboxMakeDirectory } from "@/lib/vercel-sandbox/ops/make-directory";

export async function initializeSandbox() {
  const startingDetails = {
    source:
      "@little-nebulae/cluster-protostar/src/features/sandbox/ops/initialize.ts",
  } satisfies ResultDetails;

  const createResult = await vercelSandboxCreate();
  if (!createResult.success) {
    return createDetailedFailure({
      error: createResult.error,
      details: {
        ...startingDetails,
        children: [createResult],
      },
    });
  }
  const sandbox = createResult.data;

  const makeDirectoryResult = await vercelSandboxMakeDirectory({
    sandbox,
    path: SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH,
    recursive: true,
  });
  if (!makeDirectoryResult.success) {
    return createDetailedFailure({
      error: makeDirectoryResult.error,
      details: {
        ...startingDetails,
        children: [createResult, makeDirectoryResult],
      },
    });
  }
}
