import { UNEXPECTED_ERROR_CODE } from "@little-nebulae/cluster-core";
import { type } from "arktype";

export const ShutDownToolJsonOutputSchema = type({
  startedAt: "string.date.iso",
});

export const ShutDownToolErrorOutputSchema = type({
  code: type.unit(UNEXPECTED_ERROR_CODE),
  message: "string.nonblank",
});
