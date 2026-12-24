import { type } from "arktype";

import { MESSAGE_PART_TYPE_ENUM, RUN_SCRIPT_TOOL_NAME } from "@/constants";
import { RunScriptToolInputSchema } from "@/schemas/tools/run-script/input";

const RunScriptToolCallPartSchema = type({
  type: type.unit(MESSAGE_PART_TYPE_ENUM.TOOL_CALL),
  toolCallId: "string",
  toolName: type.unit(RUN_SCRIPT_TOOL_NAME),
  input: RunScriptToolInputSchema,
});
