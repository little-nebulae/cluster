import { type } from "arktype";

import { MESSAGE_ROLE_ENUM } from "@/constants";
import { MessageSharedSchema } from "@/schemas/message/shared";

export const SystemMessageSchema = type({
  "...": MessageSharedSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.SYSTEM),
  content: "string.nonblank",
});
