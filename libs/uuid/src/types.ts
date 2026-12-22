import type { Tagged } from "type-fest";

export type UuidStringTagName = "Uuid";

export type UuidVersion = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export type UuidString<T extends UuidVersion | undefined = undefined> = Tagged<
  `${string}-${string}-${string}-${string}-${string}`,
  UuidStringTagName,
  { version: T }
>;
