import type { UserConfig } from "tsdown";

export function createLibConfig({
  platform = "neutral",
  exports = true,
  dts = true,
  tsconfig = true,
  publint = true,
  attw = true,
}: Pick<
  UserConfig,
  "platform" | "exports" | "dts" | "tsconfig" | "publint" | "attw"
> = {}) {
  return {
    // Build options
    platform,
    exports,
    // TypeScript options
    dts,
    tsconfig,
    // Lint options
    publint,
    attw,
  } satisfies UserConfig;
}
