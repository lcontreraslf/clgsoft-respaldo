import { db } from '@/server/db'
import { clients } from '@/server/db/schema'
import { eq, and, ilike, isNull, sql, asc } from 'drizzle-orm'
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
    // Fix 1: eliminado orderBy?: any — orden fijo por createdAt asc
    // Fix 2: isNull(clients.deletedAt) en baseWhere — soft delete correcto
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        query?: string
    }) {
        const { organizationId, limit = 10, offset = 0, query } = params

        const baseWhere = and(
            eq(clients.organizationId, organizationId),
            isNull(clients.deletedAt),
            query ? ilike(clients.name, `%${query}%`) : undefined,
        )

        const rows = await db.query.clients.findMany({
            where: baseWhere,
            limit,
            offset,
            orderBy: asc(clients.createdAt),
        })

        const totalResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(clients)
            .where(baseWhere)

        return {
            list: rows.map(toCustomerUI),
            total: Number(totalResult[0]?.count ?? 0),
        }
    }

    async getById(id: string, organizationId: string): Promise<CustomerUI | null> {
        const row = await db.query.clients.findFirst({
            where: and(
                eq(clients.id, id),
                eq(clients.organizationId, organizationId),
                isNull(clients.deletedAt),
            ),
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
            .set({ ...data, updatedAt: new Date() })
            .where(
                and(
                    eq(clients.id, id),
                    eq(clients.organizationId, organizationId),
                    isNull(clients.deletedAt),
                ),
            )
            .returning()
        return result ? toCustomerUI(result) : null
    }

    // Fix 3: soft delete — setea deletedAt en lugar de borrar físicamente
    async delete(id: string, organizationId: string): Promise<CustomerUI | null> {
        const [result] = await db
            .update(clients)
            .set({ deletedAt: new Date() })
            .where(
                and(
                    eq(clients.id, id),
                    eq(clients.organizationId, organizationId),
                    isNull(clients.deletedAt),
                ),
            )
            .returning()
        return result ? toCustomerUI(result) : null
    }
}

export const customersRepository = new CustomersRepository()