import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export type MessageId = Tagged<UuidString<"7">, "MessageId">;

export const MESSAGE_ROLE_ENUM = {
  SYSTEM: "system",
  AGENT: "agent",
} as const;

export const messageTable = sqliteTable("messages", {
  id: createIdColumn<MessageId>(),
  role: text("role", {
    enum: [MESSAGE_ROLE_ENUM.SYSTEM, MESSAGE_ROLE_ENUM.AGENT],
  }).notNull(),
  content: text("content").notNull(),
  ...timestamps,
});

export type SelectedMessage = typeof messageTable.$inferSelect;
export type InsertedMessage = typeof messageTable.$inferInsert;
