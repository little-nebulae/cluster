import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export type LlmMessageId = Tagged<UuidString<"7">, "LlmMessageId">;

export const LLM_MESSAGE_ROLE_ENUM = {
  SYSTEM: "system",
  AGENT: "agent",
} as const;

export const llmMessageTable = sqliteTable("llm_messages", {
  id: createIdColumn<LlmMessageId>(),
  role: text("role", {
    enum: [LLM_MESSAGE_ROLE_ENUM.SYSTEM, LLM_MESSAGE_ROLE_ENUM.AGENT],
  }).notNull(),
  content: text("content").notNull(),
  ...timestamps,
});

export type SelectedLlmMessage = typeof llmMessageTable.$inferSelect;
export type InsertedLlmMessage = typeof llmMessageTable.$inferInsert;
