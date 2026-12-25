import { type } from "arktype";

import {
  MESSAGE_PART_TYPE_ENUM,
  MESSAGE_ROLE_ENUM,
  RUN_SCRIPT_TOOL_NAME,
  SHUT_DOWN_TOOL_NAME,
} from "@/constants";
import { MessageSharedSchema } from "@/schemas/message/shared";
import { RunScriptToolInputSchema } from "@/schemas/tools/run-script/input";
import { ShutDownToolInputSchema } from "@/schemas/tools/shut-down/input";

const ToolCallPartSharedSchema = type({
  type: type.unit(MESSAGE_PART_TYPE_ENUM.TOOL_CALL),
  toolCallId: "string",
});

const RunScriptToolCallPartSchema = type({
  "...": ToolCallPartSharedSchema,
  toolName: type.unit(RUN_SCRIPT_TOOL_NAME),
  input: RunScriptToolInputSchema,
});
export type RunScriptToolCallPart = typeof RunScriptToolCallPartSchema.infer;

const ShutDownToolCallPartSchema = type({
  "...": ToolCallPartSharedSchema,
  toolName: type.unit(SHUT_DOWN_TOOL_NAME),
  input: ShutDownToolInputSchema,
});
export type ShutDownToolCallPart = typeof ShutDownToolCallPartSchema.infer;

const AssistantMessageContentSchema = type
  .or(RunScriptToolCallPartSchema, ShutDownToolCallPartSchema)
  .array();
export type AssistantMessageContent =
  typeof AssistantMessageContentSchema.infer;

export const AssistantMessageSchema = type({
  "...": MessageSharedSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.ASSISTANT),
  content: AssistantMessageContentSchema,
});
