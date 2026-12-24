import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { AssistantMessageContent } from "@/schemas/message/assistant";
import type { ToolMessageContent } from "@/schemas/message/tool";
import type { MessageId } from "@/types";

import { MESSAGE_ROLE_ENUM } from "@/constants";

export const messageTable = sqliteTable("messages", {
  id: createIdColumn<MessageId>(),
  role: text("role", {
    enum: [
      MESSAGE_ROLE_ENUM.SYSTEM,
      MESSAGE_ROLE_ENUM.ASSISTANT,
      MESSAGE_ROLE_ENUM.TOOL,
    ],
  }).notNull(),
  content: text("content", { mode: "json" })
    .notNull()
    .$type<string | AssistantMessageContent | ToolMessageContent>(),
  ...timestamps,
});

export type SelectedMessage = typeof messageTable.$inferSelect;
export type InsertedMessage = typeof messageTable.$inferInsert;
