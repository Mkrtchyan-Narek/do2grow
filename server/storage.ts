import { db } from "./db";
import {
  users, tasks, contributions,
  type User, type UpsertUser,
  type Task, type Contribution, type CreateContributionRequest,
  type UserProfileStats
} from "@shared/schema";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // Auth methods (required by auth integration)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Task methods
  getTasks(): Promise<Task[]>;
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: Omit<Task, "id" | "createdAt">): Promise<Task>;

  // Contribution methods
  createContribution(contribution: Omit<Contribution, "id" | "createdAt" | "status" | "feedback">): Promise<Contribution>;
  getUserContributions(userId: string): Promise<(Contribution & { task: Task })[]>;
  getUserStats(userId: string): Promise<UserProfileStats>;
}

export class DatabaseStorage implements IStorage {
  // Auth implementation
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Task implementation
  async getTasks(): Promise<Task[]> {
    return await db.select().from(tasks).orderBy(desc(tasks.createdAt));
  }

  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task;
  }

  async createTask(task: Omit<Task, "id" | "createdAt">): Promise<Task> {
    const [newTask] = await db.insert(tasks).values(task).returning();
    return newTask;
  }

  // Contribution implementation
  async createContribution(contribution: Omit<Contribution, "id" | "createdAt" | "status" | "feedback">): Promise<Contribution> {
    const [newContribution] = await db.insert(contributions).values(contribution).returning();
    return newContribution;
  }

  async getUserContributions(userId: string): Promise<(Contribution & { task: Task })[]> {
    const result = await db
      .select({
        contribution: contributions,
        task: tasks,
      })
      .from(contributions)
      .innerJoin(tasks, eq(contributions.taskId, tasks.id))
      .where(eq(contributions.userId, userId))
      .orderBy(desc(contributions.createdAt));
    
    return result.map(row => ({
      ...row.contribution,
      task: row.task
    }));
  }

  async getUserStats(userId: string): Promise<UserProfileStats> {
    // Calculate stats from contributions
    // This is a simplified calculation. Real reputation logic might be more complex.
    const userContributions = await this.getUserContributions(userId);
    
    const completed = userContributions.filter(c => c.status === 'verified');
    const pending = userContributions.filter(c => c.status === 'pending');
    
    const totalTokens = completed.reduce((sum, c) => sum + c.task.tokenReward, 0);
    // Reputation score could be same as tokens or a different metric. Using tokens for now.
    const reputationScore = totalTokens; 

    return {
      totalTokens,
      reputationScore,
      completedTasks: completed.length,
      pendingTasks: pending.length
    };
  }
}

export const storage = new DatabaseStorage();
// Export authStorage for the integration to use, mapped to the same instance
export const authStorage = storage;
