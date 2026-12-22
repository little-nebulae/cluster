import { SqliteEnvSchema } from "@little-nebulae/cluster-sqlite";
import { defineConfig } from "drizzle-kit";

process.loadEnvFile(".env.local");
const processEnv = SqliteEnvSchema.assert(process.env);

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/tables.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: processEnv.SQLITE_FILE_PATH,
  },
});
