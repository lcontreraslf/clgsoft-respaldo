import { db } from '@/server/db'
import { products } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export class ProductsRepository {
    async getAll(organizationId: string) {
        return db.query.products.findMany({
            where: eq(products.organizationId, organizationId)
        })
    }
}

export const productsRepository = new ProductsRepository()
