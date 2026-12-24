import { type } from "arktype";

export const ShutDownToolInputSchema = type({
  reason: "string.nonblank",
});
