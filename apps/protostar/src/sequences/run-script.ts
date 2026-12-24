import type { AsyncResult } from "@little-nebulae/cluster-core";
import type { Sandbox } from "@vercel/sandbox";

import {
  composeErrorMessage,
  createFailure,
  createSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";

import type { RunScriptToolInput } from "@/schemas/tools/run-script/input";
import type { RunScriptToolData } from "@/schemas/tools/run-script/output";

import { RUNS_DIRECTORY_PATH } from "@/constants";
import { RunScriptToolDataSchema } from "@/schemas/tools/run-script/output";

interface RunScriptParams extends RunScriptToolInput {
  sandbox: Sandbox;
  createdAt: Date;
}

export async function runScript({
  sandbox,
  createdAt,
  script,
  ...params
}: RunScriptParams): AsyncResult<
  RunScriptToolData,
  UnexpectedError<unknown, null>
> {
  const runDirPath = `${RUNS_DIRECTORY_PATH}/${createdAt.toISOString().replaceAll(":", "-")}`;

  try {
    await sandbox.mkDir(runDirPath);

    const scriptPath = `${runDirPath}/script.ts`;
    await sandbox.writeFiles([{ path: scriptPath, content: script }]);

    const command = await sandbox.runCommand({
      cmd: "bun",
      args: [scriptPath],
      ...params,
    });

    const [stdout, stderr] = await Promise.all([
      command.stdout(),
      command.stderr(),
    ]);

    const data = RunScriptToolDataSchema.from({
      exitCode: command.exitCode,
      stdout,
      stderr,
      cwd: command.cwd,
      durationMs: command.durationMs!,
      startedAt: new Date(command.startedAt).toISOString(),
    });

    await sandbox.writeFiles([
      {
        path: `${runDirPath}/data.json`,
        content: JSON.stringify(data, null, 2),
      },
    ]);

    return createSuccess(data);
  } catch (cause) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "run script" }),
        cause,
        meta: null,
      }),
    );
  }
}
