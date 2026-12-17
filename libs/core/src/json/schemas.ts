import { type } from "arktype";

// Schemas
const JsonModule = type.module({
  JsonPrimitive: "string | number | boolean | null",
  JsonObject: "Record<string, JsonValue>",
  JsonArray: "JsonValue[]",
  JsonValue: "JsonPrimitive | JsonObject | JsonArray",
});

export const JsonPrimitiveSchema = JsonModule.JsonPrimitive;
export type JsonPrimitive = typeof JsonPrimitiveSchema.infer;

export const JsonObjectSchema = JsonModule.JsonObject;
export type JsonObject = typeof JsonObjectSchema.infer;

export const JsonArraySchema = JsonModule.JsonArray;
export type JsonArray = typeof JsonArraySchema.infer;

export const JsonValueSchema = JsonModule.JsonValue;
export type JsonValue = typeof JsonValueSchema.infer;
