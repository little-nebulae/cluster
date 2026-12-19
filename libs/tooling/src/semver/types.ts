import type { Tagged } from "type-fest";

export type SemVerTagName = "SemVer";
export type SemVer<T extends string = string> = Tagged<
  string,
  SemVerTagName,
  T
>;
