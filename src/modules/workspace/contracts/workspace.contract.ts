import { z } from 'zod'

// ─── Project ──────────────────────────────────────────────────────────────────

export const projectSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    description: z.string().optional(),
    status: z.enum(['active', 'archived', 'completed']).default('active'),
    createdAt: z.date(),
})

export const createProjectSchema = projectSchema.omit({
    id: true,
    createdAt: true,
})

export const updateProjectSchema = createProjectSchema.partial().omit({
    organizationId: true,
})

// ─── Task ─────────────────────────────────────────────────────────────────────

export const taskSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    projectId: z.string().uuid().optional(),
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    status: z.enum(['open', 'in-progress', 'done', 'closed']).default('open'),
    priority: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
    assigneeId: z.string().uuid().optional(),
    createdAt: z.date(),
})

export const createTaskSchema = taskSchema.omit({
    id: true,
    createdAt: true,
})

export const updateTaskSchema = createTaskSchema.partial().omit({
    organizationId: true,
})
