import type { ResultDetails } from "@little-nebulae/cluster-core";
import type { Except } from "type-fest";

import { createDetailedSuccess } from "@little-nebulae/cluster-core";
import { Sandbox } from "@vercel/sandbox";

import { env } from "@/config/env";

type CreateVercelSandboxParams = NonNullable<
  Except<Parameters<typeof Sandbox.create>[0], "teamId" | "projectId" | "token">
>;

export async function createVercelSandbox(
  params: CreateVercelSandboxParams = {},
) {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/create.ts",
    input: params,
  } satisfies ResultDetails;

  const sandbox = await Sandbox.create({
    ...params,
    teamId: env.VERCEL_TEAM_ID,
    projectId: env.VERCEL_PROJECT_ID,
    token: env.VERCEL_TOKEN,
  });
  return createDetailedSuccess({ details, data: sandbox });
}
