import { type } from "arktype";
import { valid } from "semver";

import type { SemVerString } from "@/semver/types";

export const SemVerStringSchema = type("string").narrow(
  (version): version is SemVerString => typeof valid(version) === "string",
);
