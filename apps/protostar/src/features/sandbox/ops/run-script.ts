import type {
  AsyncDetailedResult,
  ResultDetails,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import type { Except } from "type-fest";

import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/cluster-core";

import type { VercelSandboxRunCommandParams } from "@/lib/vercel-sandbox/ops/cmd/run";

import { SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH } from "@/features/sandbox/constants";
import { vercelSandboxCollectFinishedCommandOutput } from "@/lib/vercel-sandbox/ops/cmd/collect/output";
import { vercelSandboxRunCommand } from "@/lib/vercel-sandbox/ops/cmd/run";
import { vercelSandboxMakeDirectory } from "@/lib/vercel-sandbox/ops/fs/make-directory";
import { vercelSandboxWriteFiles } from "@/lib/vercel-sandbox/ops/fs/write-files";

export interface RunScriptParams extends Except<
  VercelSandboxRunCommandParams,
  "cmd" | "args"
> {
  script: string;
}

export async function runScript({
  sandbox,
  script,
  env = {},
  ...params
}: RunScriptParams): AsyncDetailedResult<
  {
    output: string;
    exitCode: number;
    cwd: string;
    durationMs: number | undefined;
  },
  UnexpectedError<unknown, null>
> {
  const turnName = new Date().toISOString();
  const turnPath =
    `${SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH}/${turnName}` as const;
  const scriptPath = `${turnPath}/script.js` as const;

  const { name, status } = sandbox;
  const startingDetails = {
    source:
      "@little-nebulae/cluster-protostar/src/features/sandbox/ops/prepare.ts",
    input: { sandbox: { name, status }, script, scriptPath, ...params },
  } satisfies ResultDetails;

  const makeTurnDirectoryResult = await vercelSandboxMakeDirectory({
    sandbox,
    path: turnPath,
    recursive: true,
  });
  if (!makeTurnDirectoryResult.success) {
    return createDetailedFailure({
      error: makeTurnDirectoryResult.error,
      details: { ...startingDetails, children: [makeTurnDirectoryResult] },
    });
  }

  const writeScriptFileResult = await vercelSandboxWriteFiles({
    sandbox,
    files: [
      {
        path: scriptPath,
        content: script,
      },
    ],
  });
  if (!writeScriptFileResult.success) {
    return createDetailedFailure({
      error: writeScriptFileResult.error,
      details: {
        ...startingDetails,
        children: [makeTurnDirectoryResult, writeScriptFileResult],
      },
    });
  }

  const runScriptResult = await vercelSandboxRunCommand({
    sandbox,
    env,
    cmd: "node",
    args: ["--input-type", "module", scriptPath],
    ...params,
  });
  if (!runScriptResult.success) {
    return createDetailedFailure({
      error: runScriptResult.error,
      details: {
        ...startingDetails,
        children: [
          makeTurnDirectoryResult,
          writeScriptFileResult,
          runScriptResult,
        ],
      },
    });
  }
  const command = runScriptResult.data;

  const collectOutputResult =
    await vercelSandboxCollectFinishedCommandOutput(command);
  if (!collectOutputResult.success) {
    return createDetailedFailure({
      error: collectOutputResult.error,
      details: {
        ...startingDetails,
        children: [
          makeTurnDirectoryResult,
          writeScriptFileResult,
          runScriptResult,
          collectOutputResult,
        ],
      },
    });
  }
  const output = collectOutputResult.data;

  const { exitCode, cwd, durationMs } = command;
  return createDetailedSuccess({
    data: { output, exitCode, cwd, durationMs },
    details: {
      ...startingDetails,
      children: [
        makeTurnDirectoryResult,
        writeScriptFileResult,
        runScriptResult,
        collectOutputResult,
      ],
    },
  });
}
