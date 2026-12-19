import type { Tagged } from "type-fest";

export type SemVerTagName = "SemVer";
export type SemVer = Tagged<string, SemVerTagName>;
