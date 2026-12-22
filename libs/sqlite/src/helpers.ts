import type { UuidString, UuidVersion } from "@little-nebulae/cluster-uuid";
import type { ExtractStrict } from "type-fest";

import { integer, text } from "drizzle-orm/sqlite-core";
import { randomUUID, randomUUIDv7 } from "node:crypto";

export function createIdColumn<TBrand extends UuidString<"4" | "7">>({
  name = "id",
  isPrimaryKey = true,
  uuidVersion = "7",
}: {
  name?: string;
  isPrimaryKey?: boolean;
  uuidVersion?: ExtractStrict<UuidVersion, "4" | "7">;
} = {}) {
  const id = text(name)
    .notNull()
    .$defaultFn(() => (uuidVersion === "7" ? randomUUIDv7() : randomUUID()))
    .$type<TBrand>();
  return isPrimaryKey ? id.primaryKey() : id.unique();
}

export const timestamps = {
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date()),
};
