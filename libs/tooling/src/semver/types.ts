import type { Tagged } from "type-fest";

export type SemVerStringTagName = "SemVerString";
export type SemVerString = Tagged<string, SemVerStringTagName>;
