import type { Except } from "type-fest";

import { Sandbox } from "@vercel/sandbox";

import { env } from "@/config/env";

type CreateVercelSandboxParams = NonNullable<
  Except<Parameters<typeof Sandbox.create>[0], "teamId" | "projectId" | "token">
>;

export async function createVercelSandbox(
  params: CreateVercelSandboxParams = {},
) {
  const sandbox = await Sandbox.create({
    ...params,
    teamId: env.VERCEL_TEAM_ID,
    projectId: env.VERCEL_PROJECT_ID,
    token: env.VERCEL_TOKEN,
  });
  return sandbox;
}
