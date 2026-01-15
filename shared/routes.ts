import { z } from 'zod';
import { insertContributionSchema, tasks, contributions } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  tasks: {
    list: {
      method: 'GET' as const,
      path: '/api/tasks',
      responses: {
        200: z.array(z.custom<typeof tasks.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/tasks/:id',
      responses: {
        200: z.custom<typeof tasks.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  contributions: {
    create: {
      method: 'POST' as const,
      path: '/api/contributions',
      input: insertContributionSchema,
      responses: {
        201: z.custom<typeof contributions.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    listMine: {
      method: 'GET' as const,
      path: '/api/contributions/mine',
      responses: {
        200: z.array(z.custom<typeof contributions.$inferSelect & { task: typeof tasks.$inferSelect }>()),
        401: errorSchemas.unauthorized,
      },
    },
  },
  profile: {
    stats: {
      method: 'GET' as const,
      path: '/api/profile/stats',
      responses: {
        200: z.object({
          totalTokens: z.number(),
          reputationScore: z.number(),
          completedTasks: z.number(),
          pendingTasks: z.number(),
        }),
        401: errorSchemas.unauthorized,
      },
    },
  },
};

// ============================================
// REQUIRED: buildUrl helper
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type TaskResponse = z.infer<typeof api.tasks.get.responses[200]>;
export type ContributionInput = z.infer<typeof api.contributions.create.input>;
export type ProfileStatsResponse = z.infer<typeof api.profile.stats.responses[200]>;
