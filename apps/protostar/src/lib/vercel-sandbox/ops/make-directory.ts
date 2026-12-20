import type { ResultDetails } from "@little-nebulae/cluster-core";
import type { Sandbox } from "@vercel/sandbox";

import { createDetailedSuccess } from "@little-nebulae/cluster-core";

export async function vercelSandboxMakeDirectory({
  sandbox,
  path,
  recursive = true,
}: {
  sandbox: Sandbox;
  path: string;
  recursive?: boolean;
}) {
  const details = {
    source:
      "@little-nebulae/cluster-protostar/src/lib/vercel-sandbox/make-directory.ts",
    input: { sandboxName: sandbox.name, path, recursive },
  } satisfies ResultDetails;

  const createdPath = await sandbox.fs.mkdir(path, { recursive });
  return createDetailedSuccess({ details, data: createdPath });
}
