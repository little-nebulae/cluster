import type { GetTagMetadata } from "type-fest";

import type { JsonText, JsonTextTagName, JsonValue } from "@/json/types";

export function jsonStringify<T extends JsonValue>({
  value,
  space,
}: {
  value: T;
  space?: string | number;
}) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return JSON.stringify(value, null, space) as JsonText<T>;
}

export function jsonParse<T extends JsonText>(text: T) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return JSON.parse(text) as GetTagMetadata<T, JsonTextTagName>;
}
