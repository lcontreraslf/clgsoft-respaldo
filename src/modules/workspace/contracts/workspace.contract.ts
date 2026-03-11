import { z } from 'zod'

// ─── Shared UI Schemas ────────────────────────────────────────────────────────

export const memberOptionSchema = z.object({
    value: z.string(),
    label: z.string(),
    img: z.string(),
})

export type MemberOption = z.infer<typeof memberOptionSchema>

// ─── Project ──────────────────────────────────────────────────────────────────

export const projectSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    description: z.string().optional(),
    // Alineado con pgEnum 'project_status' del schema DB
    status: z.enum(['draft', 'active', 'archived']).default('draft'),
    createdAt: z.date(),
})

export const createProjectSchema = projectSchema.omit({
    id: true,
    createdAt: true,
})

export const updateProjectSchema = createProjectSchema.partial().omit({
    organizationId: true,
})

export type Project = z.infer<typeof projectSchema>
export type CreateProjectDTO = z.infer<typeof createProjectSchema>
export type UpdateProjectDTO = z.infer<typeof updateProjectSchema>

// ─── UI / Form Schemas ────────────────────────────────────────────────────────

export const projectCreateFormSchema = z.object({
    title: z.string().min(1, { message: 'Nombre del proyecto requerido' }),
    description: z.string().min(1, { message: 'Descripción requerida' }),
    client: z.string().min(1, { message: 'Cliente requerido' }),
    company: z.string().min(1, { message: 'Empresa requerida' }),
    deadlines: z.array(z.date()).length(2, { message: 'Seleccione un rango de fechas' }),
    assignees: z.array(memberOptionSchema).optional(),
    attachments: z.array(z.any()).optional(),
})

export type ProjectCreateFormSchema = z.infer<typeof projectCreateFormSchema>

// ─── Task ─────────────────────────────────────────────────────────────────────

export const taskSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    projectId: z.string().uuid().optional(),
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    // Alineado con pgEnum 'task_status' del schema DB
    status: z.enum(['todo', 'doing', 'done']).default('todo'),
    // Alineado con pgEnum 'task_priority' del schema DB
    priority: z.enum(['low', 'medium', 'high']).default('medium'),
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

export type Task = z.infer<typeof taskSchema>
export type CreateTaskDTO = z.infer<typeof createTaskSchema>
export type UpdateTaskDTO = z.infer<typeof updateTaskSchema>
