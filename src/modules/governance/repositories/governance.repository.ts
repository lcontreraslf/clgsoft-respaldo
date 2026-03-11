import { db } from '@/server/db'
import { auditLogs } from '@/server/db/schema'
import { eq, and, inArray, desc, sql } from 'drizzle-orm'

import { AuditLog } from '../types'

// ─── DTO ──────────────────────────────────────────────────────────────────────

export interface AuditLogListResult {
    list: AuditLog[]
    total: number
}

// ─── Mapper ───────────────────────────────────────────────────────────────────

function toAuditLogDTO(row: typeof auditLogs.$inferSelect): AuditLog {
    return {
        id: row.id,
        organizationId: row.organizationId ?? null,
        actorUserId: row.actorUserId,
        action: row.action,
        entityType: row.entityType,
        entityId: row.entityId ?? null,
        metadata: (row.metadata as Record<string, unknown>) ?? null,
        ip: row.ip ?? null,
        userAgent: row.userAgent ?? null,
        requestId: row.requestId ?? null,
        createdAt: row.createdAt,
    }
}

// ─── Repository ───────────────────────────────────────────────────────────────

export class GovernanceRepository {
    /**
     * Lista audit logs de una organización con paginación y filtro opcional por acción.
     * organizationId es obligatorio — nunca se ejecuta sin aislamiento de tenant.
     */
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        filter?: string[]
    }): Promise<AuditLogListResult> {
        const { organizationId, limit = 20, offset = 0, filter } = params

        const baseWhere = and(
            eq(auditLogs.organizationId, organizationId),
            filter && filter.length > 0
                ? inArray(auditLogs.action, filter)
                : undefined,
        )

        const rows = await db.query.auditLogs.findMany({
            where: baseWhere,
            limit,
            offset,
            orderBy: desc(auditLogs.createdAt),
        })

        const totalResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(auditLogs)
            .where(baseWhere)

        return {
            list: rows.map(toAuditLogDTO),
            total: Number(totalResult[0]?.count ?? 0),
        }
    }

    /**
     * Obtiene un registro de auditoría por ID, validando pertenencia a la organización.
     */
    async getById(id: string, organizationId: string): Promise<AuditLog | null> {
        const row = await db.query.auditLogs.findFirst({
            where: and(
                eq(auditLogs.id, id),
                eq(auditLogs.organizationId, organizationId),
            ),
        })
        return row ? toAuditLogDTO(row) : null
    }
}

export const governanceRepository = new GovernanceRepository()
