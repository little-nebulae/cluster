import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";
import type { Except } from "type-fest";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { Sandbox } from "@vercel/sandbox";

import { processEnv } from "@/config/env";

export type CreateVercelSandboxParams = NonNullable<
  Except<Parameters<typeof Sandbox.create>[0], "teamId" | "projectId" | "token">
>;

export async function vercelSandboxCreate({
  env = {},
  ...params
}: CreateVercelSandboxParams = {}): AsyncDetailedResult<
  Sandbox & AsyncDisposable,
  UnexpectedError<unknown, null>
> {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/create.ts",
    input: params,
  } satisfies ResultDetails;

  try {
    const sandbox = await Sandbox.create({
      ...params,
      env,
      teamId: processEnv.VERCEL_TEAM_ID,
      projectId: processEnv.VERCEL_PROJECT_ID,
      token: processEnv.VERCEL_TOKEN,
    });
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
