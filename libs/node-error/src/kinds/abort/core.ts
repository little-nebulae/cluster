import { type } from "arktype";

export const NODE_ABORT_ERROR_CODE = "NODE_ABORT_ERROR";
export type NodeAbortErrorCode = typeof NODE_ABORT_ERROR_CODE;
export const NodeAbortErrorCodeSchema = type.unit(NODE_ABORT_ERROR_CODE);
