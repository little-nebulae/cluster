import { type } from "arktype";

export function isNodeErrnoException(
  error: Error,
): error is NodeJS.ErrnoException {
  return "errno" in error;
}

export const NodeErrnoExceptionSchema = type("<TErrno extends number>", {
  name: "string",
  message: "string",
  "cause?": "unknown",
  "stack?": "string",
  "code?": "string",
  "errno?": "TErrno",
  "path?": "string",
  "syscall?": "string",
});

export const AnyNodeErrnoExceptionSchema = NodeErrnoExceptionSchema("number");
