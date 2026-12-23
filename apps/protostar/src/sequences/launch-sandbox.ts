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
import { eq } from "drizzle-orm";

import { processEnv } from "@/config/env";
import { db } from "@/db";
import { sandboxTable } from "@/db/tables/sandbox";

export async function launchSandbox(): AsyncDetailedResult<
  Sandbox & AsyncDisposable,
  UnexpectedError<unknown, null>
> {
  const details = {
    source: "@little-nebulae/cluster-protostar/src/sequences/launch-sandbox.ts",
  } satisfies ResultDetails;
  console.log("[SYSTEM]: Initiating sandbox launch protocol...");

  let sandbox: (Sandbox & AsyncDisposable) | undefined = undefined;

  try {
    // Sandbox creation
    console.log("[SANDBOX]: Creating a new sandbox...");
    sandbox = await Sandbox.create({
      teamId: processEnv.VERCEL_TEAM_ID,
      projectId: processEnv.VERCEL_PROJECT_ID,
      token: processEnv.VERCEL_TOKEN,
      image: "vercel/sandbox/ubuntu",
    });
    console.log(`[SANDBOX]: Created ${sandbox.name} sandbox.`);

    // Packages installation
    console.log("[SANDBOX]: Initiating packages installation protocol...");
    // curl, Git, unzip
    // Installation
    const installUtilitiesCommand = await sandbox.runCommand({
      cmd: "bash",
      args: ["-c", "apt-get update && apt-get install -y curl git unzip"],
      sudo: true,
    });
    const installUtilitiesOutput = await installUtilitiesCommand.output("both");
    if (installUtilitiesCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to install curl, git, unzip in ${sandbox.name} sandbox.`,
        { cause: installUtilitiesOutput },
      );
    }
    // Check
    const checkUtilitiesCommand = await sandbox.runCommand({
      cmd: "bash",
      args: ["-c", "curl --version && git --version && unzip -v"],
    });
    if (checkUtilitiesCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to check curl, git, unzip versions in ${sandbox.name} sandbox.`,
        { cause: await checkUtilitiesCommand.output("both") },
      );
    }
    // Report
    console.log(
      `[SANDBOX]: Installed curl, git, unzip in ${sandbox.name} sandbox.`,
    );
    console.log(
      `[SANDBOX]: The command exitted with code ${installUtilitiesCommand.exitCode}:`,
    );
    console.log(installUtilitiesOutput);

    // Bun
    // Installation
    const installBunCommand = await sandbox.runCommand({
      cmd: "bash",
      args: ["-c", "curl -fsSL https://bun.com/install | bash"],
    });
    const installBunOutput = await installBunCommand.output("both");
    if (installBunCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to install Bun in ${sandbox.name} sandbox.`,
        { cause: installBunOutput },
      );
    }
    // Check
    const checkBunCommand = await sandbox.runCommand({
      cmd: "bun",
      args: ["--version"],
    });
    if (checkBunCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to check Bun's version in ${sandbox.name} sandbox.`,
        { cause: await checkBunCommand.output("both") },
      );
    }
    // Report
    console.log(`[SANDBOX]: Installed Bun in ${sandbox.name} sandbox.`);
    console.log(
      `[SANDBOX]: The command exitted with code ${installBunCommand.exitCode}:`,
    );
    console.log(installBunOutput);

    // pnpm
    // Installation
    const installPnpmCommand = await sandbox.runCommand({
      cmd: "bash",
      args: ["-c", "curl -fsSL https://get.pnpm.io | sh"],
    });
    const installPnpmOutput = await installPnpmCommand.output("both");
    if (installPnpmCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to install pnpm in ${sandbox.name} sandbox.`,
        { cause: installPnpmOutput },
      );
    }
    // Check
    const checkPnpmCommand = await sandbox.runCommand({
      cmd: "pnpm",
      args: ["--version"],
    });
    if (checkPnpmCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to check pnpm's version in ${sandbox.name} sandbox.`,
        { cause: await checkPnpmCommand.output("both") },
      );
    }
    // Report
    console.log(`[SANDBOX]: Installed pnpm in ${sandbox.name} sandbox.`);
    console.log(
      `[SANDBOX]: The command exitted with code ${installPnpmCommand.exitCode}:`,
    );
    console.log(installPnpmOutput);

    // Node.js
    // Installation
    const installNodeCommand = await sandbox.runCommand({
      cmd: "pnpm",
      args: ["runtime", "set", "node", "lts", "-g"],
    });
    const installNodeOutput = await installNodeCommand.output("both");
    if (installNodeCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to install Node.js in ${sandbox.name} sandbox.`,
        { cause: installNodeOutput },
      );
    }
    const checkNodeCommand = await sandbox.runCommand({
      cmd: "node",
      args: ["--version"],
    });
    if (checkNodeCommand.exitCode !== 0) {
      throw new Error(
        `[SANDBOX]: Failed to check Node.js's version in ${sandbox.name} sandbox.`,
        { cause: await checkNodeCommand.output("both") },
      );
    }
    // Report
    console.log(`[SANDBOX]: Installed Node.js in ${sandbox.name} sandbox.`);
    console.log(
      `[SANDBOX]: The command exitted with code ${installNodeCommand.exitCode}:`,
    );
    console.log(installNodeOutput);

    console.log("[SANDBOX]: Packages installation sequence complete.");

    // File system setup
    console.log("[SANDBOX]: Initiating file system setup protocol...");

    const PROTOSTAR_DIRECTORY_ABSOLUTE_PATH = "/protostar";
    const RUNS_DIRECTORY_ABSOLUTE_PATH = `${PROTOSTAR_DIRECTORY_ABSOLUTE_PATH}/runs`;
    const WORKSPACE_DIRECTORY_ABSOLUTE_PATH = `${PROTOSTAR_DIRECTORY_ABSOLUTE_PATH}/workspace`;
    const LIBRARY_DIRECTORY_ABSOLUTE_PATH = `${PROTOSTAR_DIRECTORY_ABSOLUTE_PATH}/library`;
    const MANUAL_DIRECTORY_ABSOLUTE_PATH = `${LIBRARY_DIRECTORY_ABSOLUTE_PATH}/manual`;

    // Making directories
    await sandbox.fs.mkdir(RUNS_DIRECTORY_ABSOLUTE_PATH, { recursive: true });
    await sandbox.fs.mkdir(WORKSPACE_DIRECTORY_ABSOLUTE_PATH, {
      recursive: true,
    });
    await sandbox.fs.mkdir(MANUAL_DIRECTORY_ABSOLUTE_PATH, { recursive: true });

    console.log(
      `[SANDBOX]: Made 3 directories recursively at: ${RUNS_DIRECTORY_ABSOLUTE_PATH}, ${WORKSPACE_DIRECTORY_ABSOLUTE_PATH}, ${MANUAL_DIRECTORY_ABSOLUTE_PATH}.`,
    );

    console.log("[SANDBOX]: File system setup sequence complete.");

    // Saving reference to the database
    await db.insert(sandboxTable).values({ name: sandbox.name });

    // Final report
    console.log("[SANDBOX]: Sandbox launch sequence complete.");
    console.log(`[SANDBOX]: ${sandbox.name} operational.`);
    console.log("[SANDBOX]: Transferring control to SYSTEM...");

    return createDetailedSuccess({ details, data: sandbox });
  } catch (error) {
    console.error("[SANDBOX]: Sandbox launch sequence failed:");
    console.error(error);
    // Clean up on throw
    if (sandbox !== undefined) {
      try {
        await sandbox.stop();
        await sandbox.delete({ deleteOrphanSnapshots: true });
        await db
          .delete(sandboxTable)
          .where(eq(sandboxTable.name, sandbox.name));
      } catch (cleanupError) {
        console.warn("[SANDBOX]: Clean up sequence failed:");
        console.warn(cleanupError);
      }
    }
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation: "launch sandbox" }),
        cause: error,
        meta: null,
      }),
    });
  }
}
