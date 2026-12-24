import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { Tagged } from "type-fest";

import { type } from "arktype";

import { MESSAGE_PART_TYPE_ENUM, MESSAGE_ROLE_ENUM } from "@/constants";
import {
  RUN_SCRIPT_TOOL_NAME,
  RunScriptToolInputSchema,
} from "@/tools/run-script";
import {
  SHUT_DOWN_TOOL_NAME,
  ShutDownToolInputSchema,
} from "@/tools/shut-down";

export type MessageId = Tagged<UuidString<"7">, "MessageId">;
export const MessageIdSchema = type("string.uuid.v7").as<MessageId>();

export const SystemMessageSchema = type({
  id: MessageIdSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.SYSTEM),
  content: "string.nonblank",
  createdAt: "Date",
  updatedAt: "Date",
});
export type SystemMessage = typeof SystemMessageSchema.infer;

const ToolCallPartTypeSchema = type.unit(MESSAGE_PART_TYPE_ENUM.TOOL_CALL);

const RunScriptToolCallPartSchema = type({
  type: ToolCallPartTypeSchema,
  toolCallId: "string",
  toolName: type.unit(RUN_SCRIPT_TOOL_NAME),
  input: RunScriptToolInputSchema,
});

const ShutDownToolCallPartSchema = type({
  type: ToolCallPartTypeSchema,
  toolCallId: "string",
  toolName: type.unit(SHUT_DOWN_TOOL_NAME),
  input: ShutDownToolInputSchema,
});

export const AssistantMessageSchema = type({
  id: MessageIdSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.ASSISTANT),
  content: type
    .or(RunScriptToolCallPartSchema, ShutDownToolCallPartSchema)
    .array(),
  createdAt: "Date",
  updatedAt: "Date",
});
export type AssistantMessage = typeof AssistantMessageSchema.infer;
