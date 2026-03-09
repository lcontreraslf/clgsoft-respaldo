import { db } from '@/server/db'
import { customers } from '@/server/db/schema'
import { eq, and } from 'drizzle-orm'

export class CustomersRepository {
    async getAll(organizationId: string) {
        return db.query.customers.findMany({
            where: eq(customers.organizationId, organizationId)
        })
    }
    
    async getById(id: string, organizationId: string) {
        return db.query.customers.findFirst({
            where: and(eq(customers.id, id), eq(customers.organizationId, organizationId))
        })
    }
}

export const customersRepository = new CustomersRepository()
