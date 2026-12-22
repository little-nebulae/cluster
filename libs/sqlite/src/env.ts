import { type } from "arktype";

export const SqliteEnvSchema = type({
  SQLITE_FILE_PATH: "string.nonblank",
});
