import { drizzle } from "drizzle-orm/tursodatabase/database";

import { processEnv } from "@/config/env";

export const db = drizzle(processEnv.SQLITE_FILE_PATH);
