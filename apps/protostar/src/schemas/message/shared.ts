import { type } from "arktype";

import type { MessageId } from "@/types";

export const MessageSharedSchema = type({
  id: type("string.uuid.v7").as<MessageId>(),
  createdAt: "Date",
  updatedAt: "Date",
});
