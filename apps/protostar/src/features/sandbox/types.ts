import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

export type SandboxId = Tagged<UuidString<"7">, "SandboxId">;
