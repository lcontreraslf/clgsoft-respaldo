import { db } from '@/server/db'
import { clients } from '@/server/db/schema'
import { eq, and, ilike, sql, asc } from 'drizzle-orm'
import type { CustomerUI } from '../types'
import type { CreateCustomerInput, UpdateCustomerInput } from '../contracts/customers.contract'
import type { CustomersRepositoryInterface } from './customers.repository.interface'

function toCustomerUI(row: typeof clients.$inferSelect): CustomerUI {
  return {
    id: row.id,
    organizationId: row.organizationId,
    name: row.name,
    email: row.email ?? '',
    rut: row.rut,
    createdAt: row.createdAt,
    firstName: row.name.split(' ')[0] ?? '',
    lastName: row.name.split(' ').slice(1).join(' ') ?? '',
    img: '',
    role: 'Client',
    status: 'active',
    lastOnline: Date.now(),
    totalSpending: 0,
    personalInfo: {
      location: '',
      title: '',
      birthday: '',
      phoneNumber: row.phone ?? '',
      dialCode: '',
      address: '',
      postcode: '',
      city: '',
      country: '',
      facebook: '',
      twitter: '',
      pinterest: '',
      linkedIn: '',
    },
    orderHistory: [],
    paymentMethod: [],
    subscription: [],
  }
}


export class CustomersRepository implements CustomersRepositoryInterface {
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

        const rows = await db.query.clients.findMany({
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
            list: rows.map(toCustomerUI),
            total: Number(totalResult[0]?.count || 0)
        }
    }
    
    async getById(id: string, organizationId: string): Promise<CustomerUI | null> {
        const row = await db.query.clients.findFirst({
            where: and(eq(clients.id, id), eq(clients.organizationId, organizationId))
        })
        return row ? toCustomerUI(row) : null
    }

    async create(organizationId: string, data: CreateCustomerInput): Promise<CustomerUI> {
        const [result] = await db.insert(clients).values({ ...data, organizationId }).returning()
        return toCustomerUI(result)
    }

    async update(id: string, organizationId: string, data: UpdateCustomerInput): Promise<CustomerUI | null> {
        const [result] = await db
            .update(clients)
            .set(data)
            .where(and(eq(clients.id, id), eq(clients.organizationId, organizationId)))
            .returning()
        return result ? toCustomerUI(result) : null
    }

    async delete(id: string, organizationId: string): Promise<CustomerUI | null> {
        const [result] = await db
            .delete(clients)
            .where(and(eq(clients.id, id), eq(clients.organizationId, organizationId)))
            .returning()
        return result ? toCustomerUI(result) : null
    }
}

export const customersRepository = new CustomersRepository()
