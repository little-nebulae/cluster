import { type } from "arktype";

import { AssistantMessageSchema } from "@/schemas/message/assistant";
import { SystemMessageSchema } from "@/schemas/message/system";
import { ToolMessageSchema } from "@/schemas/message/tool";

export const MessageSchema = type.or(
  SystemMessageSchema,
  AssistantMessageSchema,
  ToolMessageSchema,
);
