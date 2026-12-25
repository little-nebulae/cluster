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

import { RunScriptToolDataSchema } from "@/schemas/tools/run-script/output";

interface RunScriptParams extends RunScriptToolInput {
  sandbox: Sandbox;
  toolCallId: string;
}

export async function runScript({
  sandbox,
  script,
  toolCallId,
  ...params
}: RunScriptParams): AsyncResult<
  { value: RunScriptToolData; meta: { toolCallId: string } },
  UnexpectedError<unknown, { toolCallId: string }>
> {
  try {
    const command = await sandbox.runCommand({
      cmd: "bun",
      args: ["--eval", script],
      ...params,
    });

    const [stdout, stderr] = await Promise.all([
      command.stdout(),
      command.stderr(),
    ]);

    return createSuccess({
      value: RunScriptToolDataSchema.from({
        exitCode: command.exitCode,
        stdout,
        stderr,
        cwd: command.cwd,
        durationMs: command.durationMs!,
        startedAt: new Date(command.startedAt).toISOString(),
      }),
      meta: { toolCallId },
    });
  } catch (cause) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "run script" }),
        cause,
        meta: { toolCallId },
      }),
    );
  }
}
