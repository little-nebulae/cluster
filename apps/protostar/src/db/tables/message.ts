import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sql } from "drizzle-orm";
import { check, sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { RunScriptToolCallPart } from "@/tools/run-script";
import type { ShutDownToolCallPart } from "@/tools/shut-down";
import type { MessageId } from "@/types";

import { MESSAGE_ROLE_ENUM } from "@/constants";

export const messageTable = sqliteTable(
  "messages",
  {
    id: createIdColumn<MessageId>(),
    role: text("role", {
      enum: [
        MESSAGE_ROLE_ENUM.SYSTEM,
        MESSAGE_ROLE_ENUM.ASSISTANT,
        MESSAGE_ROLE_ENUM.TOOL,
      ],
    }).notNull(),
    content: text("content"),
    toolCallPart: text("tool_call_part", { mode: "json" }).$type<
      RunScriptToolCallPart | ShutDownToolCallPart
    >(),
    ...timestamps,
  },
  (table) => [
    check(
      "role_variant",
      sql`CASE ${table.role}
        WHEN ${MESSAGE_ROLE_ENUM.SYSTEM} THEN
          ${table.content} IS NOT NULL AND ${table.toolCallPart} IS NULL
        WHEN ${MESSAGE_ROLE_ENUM.ASSISTANT} THEN
          ${table.content} IS NULL AND ${table.toolCallPart} IS NOT NULL
        ELSE 0
      END`,
    ),
  ],
);

export type SelectedMessage = typeof messageTable.$inferSelect;
export type InsertedMessage = typeof messageTable.$inferInsert;
