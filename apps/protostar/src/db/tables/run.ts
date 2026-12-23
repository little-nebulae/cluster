import type { UuidString } from "@little-nebulae/cluster-uuid";
import type { JsonObject, Tagged } from "type-fest";

import { createIdColumn, timestamps } from "@little-nebulae/cluster-sqlite";
import { sql } from "drizzle-orm";
import { check, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { RUN_SCRIPT_TOOL_STATUS_ENUM } from "@/tools/run-script";

export type RunId = Tagged<UuidString<"7">, "RunId">;

export const runTable = sqliteTable(
  "runs",
  {
    id: createIdColumn<RunId>(),
    script: text("script").notNull(),
    cwd: text("cwd").notNull(),
    env: text("env", { mode: "json" }).$type<Record<string, string>>(),
    timeoutMs: integer("timeout_ms").notNull(),
    status: text("status", {
      enum: [
        RUN_SCRIPT_TOOL_STATUS_ENUM.FINISHED,
        RUN_SCRIPT_TOOL_STATUS_ENUM.ERRORED,
      ],
    }).notNull(),
    exitCode: integer("exit_code"),
    stdout: text("stdout"),
    stderr: text("stderr"),
    durationMs: integer("duration_ms"),
    startedAt: text("started_at"),
    errorCode: text("error_code"),
    errorMessage: text("error_message"),
    errorMeta: text("error_meta", { mode: "json" }).$type<JsonObject>(),
    ...timestamps,
  },
  (table) => [
    check(
      "status_variant",
      sql`CASE ${table.status}
        WHEN ${RUN_SCRIPT_TOOL_STATUS_ENUM.FINISHED} THEN
          ${table.exitCode} IS NOT NULL AND ${table.stdout} IS NOT NULL AND ${table.stderr} IS NOT NULL AND ${table.durationMs} IS NOT NULL AND ${table.startedAt} IS NOT NULL AND ${table.errorCode} IS NULL AND ${table.errorMessage} IS NULL AND ${table.errorMeta} IS NULL
        WHEN ${RUN_SCRIPT_TOOL_STATUS_ENUM.ERRORED} THEN
          ${table.exitCode} IS NULL AND ${table.stdout} IS NULL AND ${table.stderr} IS NULL AND ${table.durationMs} IS NULL AND ${table.startedAt} IS NULL AND ${table.errorCode} IS NOT NULL AND ${table.errorMessage} IS NOT NULL AND ${table.errorMeta} IS NOT NULL
        ELSE 0
      END`,
    ),
  ],
);

export type SelectedRun = typeof runTable.$inferSelect;
export type InsertedRun = typeof runTable.$inferInsert;
