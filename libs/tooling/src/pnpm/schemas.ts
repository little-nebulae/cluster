import { type } from "arktype";

import { SemVerStringSchema } from "@/semver/schemas";

export const PnpmWorkspaceSchema = type({
  // Monorepo settings
  "packages?": "string[]",
  "catalog?": type.Record(
    "string",
    SemVerStringSchema.or(
      type("string").narrow((value) => value.startsWith("workspace:")),
    ),
  ),
  // Dependency settings
  "savePrefix?": type.enumerated("", "^", "~", "="),
});
