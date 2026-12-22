import type { defineConfig } from "vitest/config";

export const testConfig = {
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    typecheck: {
      enabled: true,
    },
  },
} satisfies ReturnType<typeof defineConfig>;
