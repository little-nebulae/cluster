import type { Sandbox } from "@vercel/sandbox";

export async function vercelSandboxMakeDirectory({
  sandbox,
  path,
  recursive = true,
}: {
  sandbox: Sandbox;
  path: string;
  recursive?: boolean;
}) {
  const createdPath = await sandbox.fs.mkdir(path, { recursive });
  return createdPath;
}
