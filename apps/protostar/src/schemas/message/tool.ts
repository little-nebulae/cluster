import { type } from "arktype";

import {
  MESSAGE_PART_TYPE_ENUM,
  RUN_SCRIPT_TOOL_NAME,
  TOOL_RESULT_OUTPUT_TYPE_ENUM,
} from "@/constants";
import {
  RunScriptToolErrorOutputSchema,
  RunScriptToolJsonOutputSchema,
} from "@/schemas/tools/run-script/output";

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
      value: RunScriptToolJsonOutputSchema,
    },
    {
      type: type.unit(TOOL_RESULT_OUTPUT_TYPE_ENUM.ERROR_JSON),
      value: RunScriptToolErrorOutputSchema,
    },
  ),
});
