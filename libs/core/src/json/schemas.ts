import type { Scope } from "arktype";

import { scope, type } from "arktype";

import type {
  JsonArray,
  JsonObject,
  JsonPrimitive,
  JsonText,
  JsonValue,
} from "@/json/types";

export const JsonScope: Scope<{
  JsonPrimitive: JsonPrimitive;
  JsonObject: JsonObject;
  JsonArray: JsonArray;
  JsonValue: JsonValue;
}> = scope({
  JsonPrimitive: "string | number | boolean | null",
  JsonObject: () =>
    JsonScope.type("Record<string, JsonValue>").narrow((value, context) => {
      const proto = Object.getPrototypeOf(value);
      return (
        proto === Object.prototype ||
        proto === null ||
        context.mustBe("a plain object")
      );
    }),
  JsonArray: "JsonValue[]",
  JsonValue: "JsonPrimitive | JsonObject | JsonArray",
});

export const JsonPrimitiveSchema = JsonScope.resolve("JsonPrimitive");
export const JsonObjectSchema = JsonScope.resolve("JsonObject");
export const JsonArraySchema = JsonScope.resolve("JsonArray");
export const JsonValueSchema = JsonScope.resolve("JsonValue");

export const JsonTextSchema = type("string.json").as<JsonText>();
