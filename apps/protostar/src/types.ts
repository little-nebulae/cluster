import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

export type MessageId = Tagged<UuidString<"7">, "MessageId">;
