import { db } from '@/server/db'
import { customers } from '@/server/db/schema'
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
            eq(customers.organizationId, organizationId),
            query ? ilike(customers.name, `%${query}%`) : undefined
        )

        const list = await db.query.customers.findMany({
            where: baseWhere,
            limit,
            offset,
            orderBy: orderBy || asc(customers.createdAt)
        })

        const totalResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(customers)
            .where(baseWhere)

        return {
            list,
            total: Number(totalResult[0]?.count || 0)
        }
    }
    
    async getById(id: string, organizationId: string) {
        return db.query.customers.findFirst({
            where: and(eq(customers.id, id), eq(customers.organizationId, organizationId))
        })
    }

    async create(organizationId: string, data: any) {
        const [result] = await db.insert(customers).values({ ...data, organizationId }).returning()
        return result
    }

    async update(id: string, organizationId: string, data: any) {
        const [result] = await db
            .update(customers)
            .set(data)
            .where(and(eq(customers.id, id), eq(customers.organizationId, organizationId)))
            .returning()
        return result
    }

    async delete(id: string, organizationId: string) {
        const [result] = await db
            .delete(customers)
            .where(and(eq(customers.id, id), eq(customers.organizationId, organizationId)))
            .returning()
        return result
    }
}

export const customersRepository = new CustomersRepository()
