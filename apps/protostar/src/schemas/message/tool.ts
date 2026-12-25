import { type } from "arktype";

import {
  MESSAGE_PART_TYPE_ENUM,
  MESSAGE_ROLE_ENUM,
  RUN_SCRIPT_TOOL_NAME,
  SHUT_DOWN_TOOL_NAME,
  TOOL_RESULT_OUTPUT_TYPE_ENUM,
} from "@/constants";
import { MessageSharedSchema } from "@/schemas/message/shared";
import {
  RunScriptToolErrorSchema,
  RunScriptToolDataSchema,
} from "@/schemas/tools/run-script/output";
import {
  ShutDownToolDataSchema,
  ShutDownToolErrorSchema,
} from "@/schemas/tools/shut-down/output";

const ToolResultPartSharedSchema = type({
  type: type.unit(MESSAGE_PART_TYPE_ENUM.TOOL_RESULT),
  toolCallId: "string",
});

const RunScriptToolResultPartSchema = type({
  "...": ToolResultPartSharedSchema,
  toolName: type.unit(RUN_SCRIPT_TOOL_NAME),
  output: type.or(
    {
      type: type.unit(TOOL_RESULT_OUTPUT_TYPE_ENUM.JSON),
      value: RunScriptToolDataSchema,
    },
    {
      type: type.unit(TOOL_RESULT_OUTPUT_TYPE_ENUM.ERROR_JSON),
      value: RunScriptToolErrorSchema,
    },
  ),
});
export type RunScriptToolResultPart =
  typeof RunScriptToolResultPartSchema.infer;

const ShutDownToolResultPartSchema = type({
  "...": ToolResultPartSharedSchema,
  toolName: type.unit(SHUT_DOWN_TOOL_NAME),
  output: type.or(
    {
      type: type.unit(TOOL_RESULT_OUTPUT_TYPE_ENUM.JSON),
      value: ShutDownToolDataSchema,
    },
    {
      type: type.unit(TOOL_RESULT_OUTPUT_TYPE_ENUM.ERROR_JSON),
      value: ShutDownToolErrorSchema,
    },
  ),
});
export type ShutDownToolResultPart = typeof ShutDownToolResultPartSchema.infer;

const ToolMessageContentSchema = type
  .or(RunScriptToolResultPartSchema, ShutDownToolResultPartSchema)
  .array();
export type ToolMessageContent = typeof ToolMessageContentSchema.infer;

export const ToolMessageSchema = type({
  "...": MessageSharedSchema,
  role: type.unit(MESSAGE_ROLE_ENUM.TOOL),
  content: ToolMessageContentSchema,
});
