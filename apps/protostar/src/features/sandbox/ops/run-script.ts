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
import { posix } from "node:path";

import type { VercelSandboxRunCommandParams } from "@/lib/vercel-sandbox/ops/cmd/run";

import { vercelSandboxCollectFinishedCommandOutput } from "@/lib/vercel-sandbox/ops/cmd/collect/output";
import { vercelSandboxRunCommand } from "@/lib/vercel-sandbox/ops/cmd/run";
import { vercelSandboxMakeDirectory } from "@/lib/vercel-sandbox/ops/fs/make-directory";
import { vercelSandboxWriteFiles } from "@/lib/vercel-sandbox/ops/fs/write-files";

export interface RunScriptParams extends Except<
  VercelSandboxRunCommandParams,
  "cmd" | "args"
> {
  script: { path: `/protostar/.turns/${string}/script.js`; content: string };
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
  const { name, status } = sandbox;
  const startingDetails = {
    source:
      "@little-nebulae/cluster-protostar/src/features/sandbox/ops/prepare.ts",
    input: { sandbox: { name, status }, script, ...params },
  } satisfies ResultDetails;

  const makeTurnDirectoryResult = await vercelSandboxMakeDirectory({
    sandbox,
    path: posix.dirname(script.path),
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
        path: script.path,
        content: script.content,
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
    args: ["--input-type", "module", script.path],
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
