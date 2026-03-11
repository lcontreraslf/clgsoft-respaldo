import { z } from 'zod'
import {
    auditLogSchema,
    uiAuditLogSchema,
    auditLogEventSchema,
    getLogsResponseSchema,
} from './contracts/governance.contract'

export type AuditLog = z.infer<typeof auditLogSchema>
export type UIAuditLog = z.infer<typeof uiAuditLogSchema>
export type AuditLogEvent = z.infer<typeof auditLogEventSchema>
export type GetLogsResponse = z.infer<typeof getLogsResponseSchema>

export type Activities = UIAuditLog[]
export type Activity = UIAuditLog
