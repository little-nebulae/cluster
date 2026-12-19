import { type } from "arktype";

import { SemVerStringSchema } from "@/semver/schemas";

export const PackageManifestDependenciesSchema = type.Record(
  "string",
  SemVerStringSchema,
);

export const PackageManifestDevEngineSchema = type({
  name: "string",
  "version?": SemVerStringSchema,
  "onFail?": type.enumerated("warn", "error", "ignore"),
});

export const PackageManifestSchema = type({
  "name?": "string",
  "version?": SemVerStringSchema,
  "type?": type.enumerated("commonjs", "module"),
  "scripts?": "Record<string, string>",
  "dependencies?": PackageManifestDependenciesSchema,
  "devDependencies?": PackageManifestDependenciesSchema,
  "peerDependencies?": PackageManifestDependenciesSchema,
  "devEngines?": {
    "packageManager?": PackageManifestDevEngineSchema.or(
      PackageManifestDevEngineSchema.array(),
    ),
    "runtime?": PackageManifestDevEngineSchema.or(
      PackageManifestDevEngineSchema.array(),
    ),
  },
});
export type PackageManifest = typeof PackageManifestSchema.infer;
