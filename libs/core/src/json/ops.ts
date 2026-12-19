import type { JsonString, JsonValue } from "@/json/types";

export function jsonStringify<T extends JsonValue>({
  value,
  space,
}: {
  value: T;
  space?: string | number;
}) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return JSON.stringify(value, null, space) as JsonString<T>;
}
