import type { Tagged } from "type-fest";

export type UuidStringTagName = "Uuid";

export type UuidString<
  T extends "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | undefined = "4",
> = Tagged<
  `${string}-${string}-${string}-${string}-${string}`,
  UuidStringTagName,
  { version: T }
>;
