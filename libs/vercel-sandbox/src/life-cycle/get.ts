import type { ResultDetails } from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { Sandbox } from "@vercel/sandbox";

export type VercelSandboxGetSandboxParams = NonNullable<
  Parameters<typeof Sandbox.get>[0]
>;

export async function vercelSandboxGetSandbox(
  params: VercelSandboxGetSandboxParams,
) {
  const details = {
    source: "@little-nebulae/cluster-vercel-sandbox/src/life-cycle/get.ts",
    input: {
      ...params,
      fetch: params.fetch === undefined ? "UNDEFINED" : "REDACTED",
      getAuthHeaders:
        params.getAuthHeaders === undefined ? "UNDEFINED" : "REDACTED",
    },
  } satisfies ResultDetails;

  try {
    const sandbox = await Sandbox.get(params);
    return createDetailedSuccess({ details, data: sandbox });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `get Vercel sandbox named ${params.name}`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
