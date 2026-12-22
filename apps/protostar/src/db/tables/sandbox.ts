import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { SandboxId } from "@/features/sandbox/types";

export const sandboxTable = sqliteTable("sandboxes", {
  id: createIdColumn<SandboxId>(),
  name: text("name").notNull().unique(),
  ...timestamps,
});

export type SelectedSandbox = typeof sandboxTable.$inferSelect;
export type InsertedSandbox = typeof sandboxTable.$inferInsert;
