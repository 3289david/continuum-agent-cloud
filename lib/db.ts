import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { text, integer, sqliteTable, real } from "drizzle-orm/sqlite-core";

const client = createClient({
  url: process.env.DATABASE_URL ?? "file:./continuum.db",
});

export const db = drizzle(client);

// Schema

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  passwordHash: text("password_hash"),
  plan: text("plan").notNull().default("free"), // free | nano | pro | team
  polarCustomerId: text("polar_customer_id"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const agents = sqliteTable("agents", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  type: text("type").notNull(), // research | coding | vps
  goal: text("goal").notNull(),
  schedule: text("schedule").notNull().default("always"),
  status: text("status").notNull().default("idle"), // idle | running | paused | terminated
  memoryFacts: integer("memory_facts").notNull().default(0),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  acuUsedMonth: real("acu_used_month").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  lastActiveAt: integer("last_active_at", { mode: "timestamp" }),
});

export const agentMemory = sqliteTable("agent_memory", {
  id: text("id").primaryKey(),
  agentId: text("agent_id")
    .notNull()
    .references(() => agents.id, { onDelete: "cascade" }),
  key: text("key").notNull(),
  value: text("value").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const agentTasks = sqliteTable("agent_tasks", {
  id: text("id").primaryKey(),
  agentId: text("agent_id")
    .notNull()
    .references(() => agents.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  status: text("status").notNull().default("pending"), // pending | running | done | failed
  acuCost: real("acu_cost").notNull().default(0),
  result: text("result"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  completedAt: integer("completed_at", { mode: "timestamp" }),
});

export const usageEvents = sqliteTable("usage_events", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  agentId: text("agent_id").references(() => agents.id),
  acuAmount: real("acu_amount").notNull(),
  eventType: text("event_type").notNull(), // token | tool_call | runtime
  polarMeterReported: integer("polar_meter_reported", { mode: "boolean" }).default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
