import { createIdColumn } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { SandboxId } from "@/features/sandbox/types";

export const sandboxTable = sqliteTable("sandboxes", {
  id: createIdColumn<SandboxId>(),
  name: text("name").notNull().unique(),
});
