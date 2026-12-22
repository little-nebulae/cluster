import { type } from "arktype";

import type { UuidString } from "@/types";

export const UuidStringSchema = type("string.uuid").as<UuidString>();

export const UuidV4StringSchema = type("string.uuid.v4").as<UuidString<"4">>();

export const UuidV7StringSchema = type("string.uuid.v7").as<UuidString<"7">>();
