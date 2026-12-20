import { type } from "arktype";

const EnvSchema = type({
  VERCEL_TEAM_ID: "string.nonblank",
  VERCEL_PROJECT_ID: "string.nonblank",
  VERCEL_TOKEN: "string.nonblank",
});

export const processEnv = EnvSchema.assert(process.env);
