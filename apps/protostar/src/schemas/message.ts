import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

import { type } from "arktype";

export type MessageId = Tagged<UuidString<"7">, "MessageId">;
export const MessageIdSchema = type("string.uuid.v7").as<MessageId>();

export const MESSAGE_ROLE_ENUM = {
  SYSTEM: "system",
} as const;

export const SystemMessageSchema = type({
  id: MessageIdSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.SYSTEM),
  content: "string.nonblank",
  createdAt: "Date",
  updatedAt: "Date",
});
export type SystemMessage = typeof SystemMessageSchema.infer;
