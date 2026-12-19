import type { Scope } from "arktype";

import { scope, type } from "arktype";

import type {
  JsonArray,
  JsonObject,
  JsonPrimitive,
  JsonString,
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

export const JsonPrimitiveSchema = JsonScope.resolve("JsonPrimitive");
export const JsonObjectSchema = JsonScope.resolve("JsonObject");
export const JsonArraySchema = JsonScope.resolve("JsonArray");
export const JsonValueSchema = JsonScope.resolve("JsonValue");

export const JsonStringSchema = type("string.json").as<JsonString>();
