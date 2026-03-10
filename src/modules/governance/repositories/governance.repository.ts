import { db } from '@/server/db'
import { eq, and, desc, sql } from 'drizzle-orm'

/**
 * Repositorio de Governance (Audit Logs).
 * Preparado para DB real con organizationId obligatorio en todas las firmas.
 * Actualmente no se invoca directamente (USE_DB=false), pero define el contrato.
 */
export class GovernanceRepository {
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        filter?: string[]
    }) {
        const { organizationId, limit = 20, offset = 0, filter } = params

        // TODO: implementar cuando se conecte DB
        // Ejemplo de implementación futura:
        // const baseWhere = and(
        //     eq(auditLogs.organizationId, organizationId),
        //     filter ? /* filtrar por tipo */ : undefined
        // )
        //
        // const list = await db.query.auditLogs.findMany({
        //     where: baseWhere,
        //     limit,
        //     offset,
        //     orderBy: desc(auditLogs.date)
        // })
        //
        // const totalResult = await db
        //     .select({ count: sql<number>`count(*)` })
        //     .from(auditLogs)
        //     .where(baseWhere)
        //
        // return {
        //     list,
        //     total: Number(totalResult[0]?.count || 0)
        // }

        void db
        void eq
        void and
        void desc
        void sql
        void organizationId
        void filter

        return {
            list: [],
            total: 0,
        }
    }
}

export const governanceRepository = new GovernanceRepository()
