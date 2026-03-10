import { db } from '@/server/db'
import { clients } from '@/server/db/schema'
import { eq, and, ilike, sql, asc } from 'drizzle-orm'

export class CustomersRepository {
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        query?: string
        orderBy?: any
    }) {
        const { organizationId, limit = 10, offset = 0, query, orderBy } = params

        const baseWhere = and(
            eq(clients.organizationId, organizationId),
            query ? ilike(clients.name, `%${query}%`) : undefined
        )

        const list = await db.query.clients.findMany({
            where: baseWhere,
            limit,
            offset,
            orderBy: orderBy || asc(clients.createdAt)
        })

        const totalResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(clients)
            .where(baseWhere)

        return {
            list,
            total: Number(totalResult[0]?.count || 0)
        }
    }
    
    async getById(id: string, organizationId: string) {
        return db.query.clients.findFirst({
            where: and(eq(clients.id, id), eq(clients.organizationId, organizationId))
        })
    }

    async create(organizationId: string, data: any) {
        const [result] = await db.insert(clients).values({ ...data, organizationId }).returning()
        return result
    }

    async update(id: string, organizationId: string, data: any) {
        const [result] = await db
            .update(clients)
            .set(data)
            .where(and(eq(clients.id, id), eq(clients.organizationId, organizationId)))
            .returning()
        return result
    }

    async delete(id: string, organizationId: string) {
        const [result] = await db
            .delete(clients)
            .where(and(eq(clients.id, id), eq(clients.organizationId, organizationId)))
            .returning()
        return result
    }
}

export const customersRepository = new CustomersRepository()
