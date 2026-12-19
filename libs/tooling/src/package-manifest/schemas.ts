import { type } from "arktype";

import { SemVerStringSchema } from "@/semver/schemas";

export const PackageManifestDependenciesSchema = type.Record(
  "string",
  SemVerStringSchema,
);

export const PackageManifestSchema = type({
  "name?": "string",
  "version?": SemVerStringSchema,
  "type?": type.enumerated("commonjs", "module"),
  "scripts?": "Record<string, string>",
  "dependencies?": PackageManifestDependenciesSchema,
  "devDependencies?": PackageManifestDependenciesSchema,
  "peerDependencies?": PackageManifestDependenciesSchema,
});
