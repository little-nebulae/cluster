import { type } from "arktype";

export const ErrorObjectSchema = type.declare<Error>().type({
  name: "string",
  message: "string",
  "cause?": "unknown",
  "stack?": "string",
});
