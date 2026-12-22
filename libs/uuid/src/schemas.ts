import { type } from "arktype";

import type { UuidString } from "@/types";

export const UuidStringSchema = type("string.uuid").as<UuidString>();
