import { type } from "arktype";

import { SemVerStringSchema } from "@/semver/schemas";

export const PackageManifestSchema = type({
  "name?": "string",
  "version?": SemVerStringSchema,
  "type?": type.enumerated("commonjs", "module"),
  "scripts?": "Record<string, string>",
});
