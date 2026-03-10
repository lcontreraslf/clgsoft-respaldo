import { z } from 'zod'
import {
    auditLogSchema,
    auditLogEventSchema,
    getLogsResponseSchema,
} from './contracts/governance.contract'

export type AuditLog = z.infer<typeof auditLogSchema>
export type AuditLogEvent = z.infer<typeof auditLogEventSchema>
export type GetLogsResponse = z.infer<typeof getLogsResponseSchema>

export type Activities = AuditLog[]
export type Activity = AuditLog
