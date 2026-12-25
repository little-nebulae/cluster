export const PROTOSTAR_DIRECTORY_PATH = "/protostar";
export const WORKSPACE_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/workspace`;
export const RUNS_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/runs`;
export const LIBRARY_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/library`;
export const MANUAL_DIRECTORY_PATH = `${LIBRARY_DIRECTORY_PATH}/manual`;

export const MESSAGE_ROLE_ENUM = {
  SYSTEM: "system",
  ASSISTANT: "assistant",
  TOOL: "tool",
} as const;
export const MESSAGE_PART_TYPE_ENUM = {
  TOOL_CALL: "tool-call",
  TOOL_RESULT: "tool-result",
} as const;

export const TOOL_RESULT_OUTPUT_TYPE_ENUM = {
  JSON: "json",
  ERROR_JSON: "error-json",
} as const;

export const RUN_SCRIPT_TOOL_NAME = "runScript";
export const RUN_SCRIPT_TOOL_TIMEOUT_MS_ENUM = {
  MAX: 300_000, // 5 minutes
  DEFAULT: 180_000, // 3 minutes
} as const;

export const SHUT_DOWN_TOOL_NAME = "shutDown";

export const DISALLOWED_PARALLEL_TOOL_CALLS_ERROR_CODE =
  "DISALLOWED_PARALLEL_TOOL_CALLS_ERROR";
