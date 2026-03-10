import { z } from 'zod'

export const auditLogEventSchema = z.object({
    type: z.string(),
    dateTime: z.number(),
    ticket: z.string().optional(),
    status: z.number().optional(),
    userName: z.string().optional(),
    username: z.string().optional(),
    userImg: z.string().optional(),
    description: z.string().optional(),
    comment: z.string().optional(),
    tags: z.array(z.string()).optional(),
    files: z.array(z.string()).optional(),
    assignee: z.string().optional(),
})

export const auditLogSchema = z.object({
    id: z.string(),
    date: z.number(),
    events: z.array(auditLogEventSchema),
})

export const getLogsResponseSchema = z.object({
    data: z.array(auditLogSchema),
    loadable: z.boolean(),
})
