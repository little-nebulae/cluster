import { SqliteEnvSchema } from "@little-nebulae/cluster-sqlite";
import { type } from "arktype";

const EnvSchema = type.merge(SqliteEnvSchema, {
  VERCEL_TEAM_ID: "string.nonblank",
  VERCEL_PROJECT_ID: "string.nonblank",
  VERCEL_TOKEN: "string.nonblank",
  GROQ_API_KEY: "string.nonblank",
});

export const processEnv = EnvSchema.assert(process.env);
