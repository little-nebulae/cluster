import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/cluster-core";
import type { CommandFinished, Sandbox } from "@vercel/sandbox";

import {
  composeErrorMessage,
  createDetailedFailure,
  createDetailedSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";

export interface VercelSandboxRunCommandParams {
  sandbox: Sandbox;
  cmd: string;
  args?: string[];
  cwd?: string;
  env?: Record<string, string>;
  timeoutMs?: number;
}

export async function vercelSandboxRunCommand({
  sandbox,
  env = {},
  ...params
}: VercelSandboxRunCommandParams): AsyncDetailedResult<
  CommandFinished,
  UnexpectedError<unknown, null>
> {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/ops/cmd/run.ts",
    input: { sandboxName: sandbox.name, ...params },
  } satisfies ResultDetails;

  try {
    const output = await sandbox.runCommand({ env, ...params });
    return createDetailedSuccess({ details, data: output });
  } catch (error) {
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: `run "${params.cmd + params.args ? params.args?.join(" ") : ""}" command from "${params.cwd ?? sandbox.cwd}" path inside ${sandbox.name} sandbox`,
        }),
        cause: error,
        meta: null,
      }),
    });
  }
}
