import { db } from '@/server/db'
import { products } from '@/server/db/schema'
import { eq, and } from 'drizzle-orm'

export class ProductsRepository {
    async getAll(organizationId: string) {
        return db.query.products.findMany({
            where: eq(products.organizationId, organizationId)
        })
    }

    async getById(id: string, organizationId: string) {
        return db.query.products.findFirst({
            where: and(eq(products.id, id), eq(products.organizationId, organizationId))
        })
    }

    async create(data: any) {
        const [result] = await db.insert(products).values(data).returning()
        return result
    }

    async update(id: string, organizationId: string, data: any) {
        const [result] = await db
            .update(products)
            .set(data)
            .where(and(eq(products.id, id), eq(products.organizationId, organizationId)))
            .returning()
        return result
    }

    async delete(id: string, organizationId: string) {
        const [result] = await db
            .delete(products)
            .where(and(eq(products.id, id), eq(products.organizationId, organizationId)))
            .returning()
        return result
    }
}

export const productsRepository = new ProductsRepository()
