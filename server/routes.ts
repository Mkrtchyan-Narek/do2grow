import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Setup Auth FIRST
  await setupAuth(app);
  registerAuthRoutes(app);

  // === API ROUTES ===

  // Public: List tasks
  app.get(api.tasks.list.path, async (req, res) => {
    const tasks = await storage.getTasks();
    res.json(tasks);
  });

  // Public: Get task details
  app.get(api.tasks.get.path, async (req, res) => {
    const task = await storage.getTask(Number(req.params.id));
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  });

  // Protected: Create Contribution
  app.post(api.contributions.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.contributions.create.input.parse(req.body);
      const userId = req.user.claims.sub; // Get user ID from Replit Auth claim

      // Verify task exists
      const task = await storage.getTask(input.taskId);
      if (!task) {
         return res.status(400).json({ message: "Task not found" });
      }

      const contribution = await storage.createContribution({
        ...input,
        userId: userId,
      });
      res.status(201).json(contribution);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Protected: My Contributions
  app.get(api.contributions.listMine.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const history = await storage.getUserContributions(userId);
    res.json(history);
  });

  // Protected: My Stats
  app.get(api.profile.stats.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const stats = await storage.getUserStats(userId);
    res.json(stats);
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingTasks = await storage.getTasks();
  if (existingTasks.length === 0) {
    console.log("Seeding database with initial tasks...");
    
    // Skill-Based
    await storage.createTask({
      title: "Research Assistance for Local History Project",
      description: "Help the City Museum compile data on 19th-century industrial buildings. Requires data entry and basic research skills. Output: A spreadsheet with at least 50 entries.",
      type: "skill",
      tokenReward: 50,
      organizationName: "City Museum Archive",
      status: "open"
    });

    await storage.createTask({
      title: "Social Media Content for 'Green Future'",
      description: "Create 3 engaging Instagram posts about recycling tips for teenagers. Must include graphics and captions.",
      type: "skill",
      tokenReward: 40,
      organizationName: "Green Future NGO",
      status: "open"
    });

    // Environmental
    await storage.createTask({
      title: "Paper Recycling Drive - Week 1",
      description: "Collect and deposit 5kg of paper at a verified recycling center. Upload photo of the receipt/weigh-in.",
      type: "environmental",
      tokenReward: 30,
      organizationName: "EcoCycle Partners",
      status: "open"
    });

    await storage.createTask({
      title: "Community Park Cleanup",
      description: "Participate in the Saturday morning cleanup at Central Park. Verify attendance with the event coordinator.",
      type: "environmental",
      tokenReward: 60,
      organizationName: "Parks Department",
      status: "open"
    });

    // Social
    await storage.createTask({
      title: "Peer Tutoring: Math Basics",
      description: "Provide 1 hour of math tutoring to a younger student. Verified by parent or teacher signature.",
      type: "social",
      tokenReward: 45,
      organizationName: "Community Learning Hub",
      status: "open"
    });

    // Simulated
    await storage.createTask({
      title: "Simulation: Crisis Management Strategy",
      description: "Draft a 500-word response strategy for a fictional PR crisis. Great for building communication skills.",
      type: "simulated",
      tokenReward: 20,
      organizationName: "Do2Grow Academy",
      status: "open"
    });
  }
}
