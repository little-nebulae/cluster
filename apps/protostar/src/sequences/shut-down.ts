import type { AsyncResult } from "@little-nebulae/cluster-core";
import type { Sandbox } from "@vercel/sandbox";

import {
  composeErrorMessage,
  createFailure,
  createSuccess,
  UnexpectedError,
} from "@little-nebulae/cluster-core";

export async function shutDown(
  sandbox: Sandbox,
): AsyncResult<
  Awaited<ReturnType<Sandbox["stop"]>>,
  UnexpectedError<unknown, null>
> {
  try {
    const data = await sandbox.stop();
    return createSuccess(data);
  } catch (cause) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "shut down" }),
        cause,
        meta: null,
      }),
    );
  }
}
