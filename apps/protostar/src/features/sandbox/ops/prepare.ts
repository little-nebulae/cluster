import type {
  AsyncDetailedResult,
  ResultDetails,
  UnexpectedError,
} from "@little-nebulae/cluster-core";
import type { Sandbox } from "@vercel/sandbox";

import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/cluster-core";

import type { CreateVercelSandboxParams } from "@/lib/vercel-sandbox/ops/create";

import { SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH } from "@/features/sandbox/constants";
import { vercelSandboxCreate } from "@/lib/vercel-sandbox/ops/create";
import { vercelSandboxMakeDirectory } from "@/lib/vercel-sandbox/ops/fs/make-directory";

export async function prepareSandbox({
  env = {},
  ...params
}: CreateVercelSandboxParams = {}): AsyncDetailedResult<
  Sandbox & AsyncDisposable,
  UnexpectedError<unknown, null>
> {
  const startingDetails = {
    source:
      "@little-nebulae/cluster-protostar/src/features/sandbox/ops/prepare.ts",
    input: params,
  } satisfies ResultDetails;

  const createSandboxResult = await vercelSandboxCreate({ env, ...params });
  if (!createSandboxResult.success) {
    return createDetailedFailure({
      error: createSandboxResult.error,
      details: {
        ...startingDetails,
        children: [createSandboxResult],
      },
    });
  }
  const sandbox = createSandboxResult.data;

  const makeDirectoryResult = await vercelSandboxMakeDirectory({
    sandbox,
    path: SANDBOX_DEFAULT_TURNS_DIRECTORY_ABSOLUTE_PATH,
    recursive: true,
  });
  if (!makeDirectoryResult.success) {
    return createDetailedFailure({
      error: makeDirectoryResult.error,
      details: {
        ...startingDetails,
        children: [createSandboxResult, makeDirectoryResult],
      },
    });
  }

  return createDetailedSuccess({
    data: sandbox,
    details: {
      ...startingDetails,
      children: [createSandboxResult, makeDirectoryResult],
    },
  });
}
