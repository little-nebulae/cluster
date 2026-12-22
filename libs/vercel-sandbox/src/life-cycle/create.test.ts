import { assert, describe, expect, test, vi } from "vitest";

import { vercelSandboxCreateSandbox } from "@/life-cycle/create";

vi.mock("@vercel/sandbox", async () => import("@vercel/sandbox-mock"));

// Success cases
describe("vercelSandboxCreateSandbox function should succeed", async () => {
  test("when called with default params", async ({ onTestFinished }) => {
    const { Sandbox: RealSandbox } =
      // oxlint-disable-next-line typescript/consistent-type-imports
      await vi.importActual<typeof import("@vercel/sandbox")>(
        "@vercel/sandbox",
      );

    const result = await vercelSandboxCreateSandbox();

    assert(result.success);

    const sandbox = result.data;

    onTestFinished(async () => {
      try {
        await sandbox.stop();
        await sandbox.delete({ deleteOrphanSnapshots: true });
      } catch (error) {
        console.error(`Failed to clean up mock sandbox named ${sandbox.name}:`);
        console.error(error);
      }
    });

    expect(sandbox).toBeInstanceOf(RealSandbox);
  });
});
