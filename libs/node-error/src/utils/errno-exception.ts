import { type } from "arktype";

export function isNodeErrnoException(
  error: Error,
): error is NodeJS.ErrnoException {
  return "errno" in error;
}

export const NodeErrnoExceptionSchema = type
  .declare<NodeJS.ErrnoException>()
  .type({
    name: "string",
    message: "string",
    "cause?": "unknown",
    "stack?": "string",
    "code?": "string",
    "errno?": "number",
    "path?": "string",
    "syscall?": "string",
  });
