import type { Scope } from "arktype";

import { scope } from "arktype";

import type {
  JsonArray,
  JsonObject,
  JsonPrimitive,
  JsonValue,
} from "@/json/types";

export const JsonScope: Scope<{
  JsonPrimitive: JsonPrimitive;
  JsonObject: JsonObject;
  JsonArray: JsonArray;
  JsonValue: JsonValue;
}> = scope({
  JsonPrimitive: "string | number | boolean | null",
  JsonObject: "Record<string, JsonValue>",
  JsonArray: "JsonValue[]",
  JsonValue: "JsonPrimitive | JsonObject | JsonArray",
});

export const JsonValueSchema = JsonScope.resolve("JsonValue");
