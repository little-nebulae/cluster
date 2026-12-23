import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export type SandboxId = Tagged<UuidString<"7">, "SandboxId">;

export const sandboxTable = sqliteTable("sandboxes", {
  id: createIdColumn<SandboxId>(),
  name: text("name").notNull().unique(),
  ...timestamps,
});

export type SelectedSandbox = typeof sandboxTable.$inferSelect;
export type InsertedSandbox = typeof sandboxTable.$inferInsert;
