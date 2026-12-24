export const PROTOSTAR_DIRECTORY_PATH = "/protostar";
export const WORKSPACE_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/workspace`;
export const RUNS_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/runs`;
export const LIBRARY_DIRECTORY_PATH = `${PROTOSTAR_DIRECTORY_PATH}/library`;
export const MANUAL_DIRECTORY_PATH = `${LIBRARY_DIRECTORY_PATH}/manual`;

export const MESSAGE_ROLE_ENUM = {
  SYSTEM: "system",
  ASSISTANT: "assistant",
} as const;
export const MESSAGE_PART_TYPE_ENUM = {
  TOOL_CALL: "tool-call",
  TOOL_RESULT: "tool-result",
} as const;
