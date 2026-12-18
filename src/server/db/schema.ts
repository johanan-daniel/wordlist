import { integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

const id = () =>
  text("id")
    .primaryKey()
    .$default(() => crypto.randomUUID());

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date());

export const users = sqliteTable("users", {
  id: id(),
  email: text("email").notNull().unique(),
  createdAt: createdAt(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date()),
});

export const words = sqliteTable("words", {
  id: id(),
  word: text("word").notNull().unique(),
  phonetic: text("phonetic"),
});

export const definitions = sqliteTable("definitions", {
  id: id(),
  wordId: text("word_id")
    .notNull()
    .references(() => words.id),
  text: text("text").notNull(),
  partOfSpeech: text("part_of_speech"),
  source: text("source"),
  sourceUrl: text("source_url"),
  createdBy: text("created_by").references(() => users.id, {
    onDelete: "cascade",
  }),
});

export const lists = sqliteTable(
  "lists",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
      }),
    name: text("name").notNull(),
    isDefault: integer("is_default", { mode: "boolean" }).notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("one_default_list")
      .on(t.userId)
      .where(sql`is_default = 1`),
  ],
);

export const listDefinitions = sqliteTable(
  "list_definitions",
  {
    listId: text("list_id")
      .notNull()
      .references(() => lists.id, {
        onDelete: "cascade",
      }),
    definitionId: text("definition_id")
      .notNull()
      .references(() => definitions.id, {
        onDelete: "cascade",
      }),
    addedAt: integer("added_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [primaryKey({ columns: [table.listId, table.definitionId] })],
);

export const examples = sqliteTable("examples", {
  id: id(),
  userId: text("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  definitionId: text("definition_id")
    .notNull()
    .references(() => definitions.id, {
      onDelete: "cascade",
    }),
  text: text("text").notNull(),
  sourceNote: text("source_note"),
  createdAt: createdAt(),
});
