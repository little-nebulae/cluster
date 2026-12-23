import type { AsyncResult } from "@little-nebulae/cluster-core";

import {
  composeErrorMessage,
  createFailure,
  createSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import { Sandbox } from "@vercel/sandbox";
import { desc } from "drizzle-orm";

import { processEnv } from "@/config/env";
import {
  MANUAL_DIRECTORY_PATH,
  RUNS_DIRECTORY_PATH,
  WORKSPACE_DIRECTORY_PATH,
} from "@/constants";
import { db } from "@/db";
import { sandboxTable } from "@/db/tables/sandbox";

export async function launch(): AsyncResult<
  Sandbox,
  UnexpectedError<unknown, null>
> {
  try {
    const [selectedSandbox] = await db
      .select()
      .from(sandboxTable)
      .orderBy(desc(sandboxTable.createdAt));

    if (selectedSandbox) {
      const sandbox = await Sandbox.get({
        name: selectedSandbox.name,
        resume: true,
        teamId: processEnv.VERCEL_TEAM_ID,
        projectId: processEnv.VERCEL_PROJECT_ID,
        token: processEnv.VERCEL_TOKEN,
      });
      return createSuccess(sandbox);
    }

    const sandbox = await Sandbox.create({
      teamId: processEnv.VERCEL_TEAM_ID,
      projectId: processEnv.VERCEL_PROJECT_ID,
      token: processEnv.VERCEL_TOKEN,
    });

    await sandbox.fs.mkdir(WORKSPACE_DIRECTORY_PATH, { recursive: true });
    await sandbox.fs.mkdir(RUNS_DIRECTORY_PATH, { recursive: true });
    await sandbox.fs.mkdir(MANUAL_DIRECTORY_PATH, { recursive: true });

    await db.insert(sandboxTable).values({ name: sandbox.name });

    return createSuccess(sandbox);
  } catch (error) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "launch" }),
        cause: error,
        meta: null,
      }),
    );
  }
}
