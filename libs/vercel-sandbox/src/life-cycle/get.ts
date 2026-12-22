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

export async function vercelSandboxGetSandbox({
  name,
  resume = false,
  ...params
}: VercelSandboxGetSandboxParams) {
  const details = {
    source: "@little-nebulae/cluster-vercel-sandbox/src/life-cycle/get.ts",
    input: {
      name,
      resume,
      hasOnResumeCallback: params.onResume !== undefined,
      hasAbortSignal: params.signal !== undefined,
    },
  } satisfies ResultDetails;

  try {
    const sandbox = await Sandbox.get({ name, resume, ...params });
    return createDetailedSuccess({ details, data: sandbox });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `get Vercel sandbox named ${name}`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
