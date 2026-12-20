import type { ResultDetails } from "@little-nebulae/cluster-core";

import { createDetailedFailure } from "@little-nebulae/cluster-core";

import { vercelSandboxCreate } from "@/lib/vercel-sandbox/ops/create";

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
}
