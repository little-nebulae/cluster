import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { Sandbox } from "@vercel/sandbox";

export type VercelSandboxCreateSandboxParams = NonNullable<
  Parameters<typeof Sandbox.create>[0]
>;

export async function vercelSandboxCreateSandbox({
  env = {},
  ...params
}: VercelSandboxCreateSandboxParams = {}): AsyncDetailedResult<
  Sandbox & AsyncDisposable,
  UnexpectedError<unknown, null>
> {
  const details = {
    source: "@little-nebulae/cluster-vercel-sandbox/src/life-cycle/create.ts",
    input: params,
  } satisfies ResultDetails;

  try {
    const sandbox = await Sandbox.create({ env, ...params });
    return createDetailedSuccess({ details, data: sandbox });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation: "create Vercel sandbox" }),
        cause: error,
        meta: null,
      }),
    });
  }
}
