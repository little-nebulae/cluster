import type { Tagged } from "type-fest";

export type JsonPrimitive = string | number | boolean | null;

export type JsonObject = { [k: string]: JsonValue };

export type JsonArray = JsonValue[];

export type JsonValue = JsonPrimitive | JsonObject | JsonArray;

export type JsonTextTagName = "JsonText";
export type JsonText<T extends JsonValue = JsonValue> = Tagged<
  string,
  JsonTextTagName,
  T
>;
