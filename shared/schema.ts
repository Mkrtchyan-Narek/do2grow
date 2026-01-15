import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Export everything from auth models first
export * from "./models/auth";

// Import users table from auth to extend/relate to it
import { users } from "./models/auth";

// === TABLE DEFINITIONS ===

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type", { enum: ['skill', 'social', 'environmental', 'simulated'] }).notNull(),
  tokenReward: integer("token_reward").notNull(),
  organizationName: text("organization_name").notNull(),
  status: text("status", { enum: ['open', 'closed'] }).default('open').notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contributions = pgTable("contributions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id), // Link to Replit Auth user
  taskId: integer("task_id").notNull().references(() => tasks.id),
  status: text("status", { enum: ['pending', 'verified', 'rejected'] }).default('pending').notNull(),
  proofContent: text("proof_content").notNull(), // Text description or link
  feedback: text("feedback"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===

export const usersRelations = relations(users, ({ many }) => ({
  contributions: many(contributions),
}));

export const tasksRelations = relations(tasks, ({ many }) => ({
  contributions: many(contributions),
}));

export const contributionsRelations = relations(contributions, ({ one }) => ({
  user: one(users, {
    fields: [contributions.userId],
    references: [users.id],
  }),
  task: one(tasks, {
    fields: [contributions.taskId],
    references: [tasks.id],
  }),
}));

// === ZOD SCHEMAS ===

export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true, createdAt: true });
export const insertContributionSchema = createInsertSchema(contributions).omit({ id: true, userId: true, createdAt: true, status: true, feedback: true });

// === EXPLICIT API CONTRACT TYPES ===

export type Task = typeof tasks.$inferSelect;
export type Contribution = typeof contributions.$inferSelect;

export type CreateContributionRequest = z.infer<typeof insertContributionSchema>;

export type TaskResponse = Task;
export type ContributionResponse = Contribution & { task?: Task }; // Include task details in response often

// Custom type for user profile with stats (calculated on read, not stored in basic auth user table)
export interface UserProfileStats {
  totalTokens: number;
  reputationScore: number;
  completedTasks: number;
  pendingTasks: number;
}
