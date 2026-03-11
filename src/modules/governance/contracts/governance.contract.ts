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

// Legacy UI Schema
export const uiAuditLogSchema = z.object({
    id: z.string(),
    date: z.number(),
    events: z.array(auditLogEventSchema),
})

// DB Schema (Real source of truth)
export const auditLogSchema = z.object({
    id: z.string(),
    organizationId: z.string().nullable(),
    actorUserId: z.string(),
    action: z.string(),
    entityType: z.string(),
    entityId: z.string().nullable(),
    metadata: z.record(z.string(), z.unknown()).nullable(),
    ip: z.string().nullable(),
    userAgent: z.string().nullable(),
    requestId: z.string().nullable(),
    createdAt: z.date(),
})

export const getLogsResponseSchema = z.object({
    data: z.array(z.union([auditLogSchema, uiAuditLogSchema])),
    loadable: z.boolean(),
})
