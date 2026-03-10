import { customersRepository } from '../repositories/customers.repository'
import {
    createCustomerSchema,
    updateCustomerSchema,
} from '../contracts/customers.contract'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'
import type { CreateCustomerDTO, UpdateCustomerDTO } from '../types'

import { userDetailData } from '@/mock/data/usersData'
import wildCardSearch from '@/utils/wildCardSearch'
import sortBy, { Primer } from '@/utils/sortBy'
import paginate from '@/utils/paginate'

export class CustomersService {
    // ─── Mock-aware: lista paginada (reemplaza @/server/actions/getCustomers) ───
    async getCustomersMock(params: {
        [key: string]: string | string[] | undefined
    }) {
        const {
            pageIndex = '1',
            pageSize = '10',
            sortKey = '',
            order,
            query,
        } = params

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const customers = userDetailData as any[]

        let data = structuredClone(customers)
        let total = customers.length

        if (sortKey) {
            if (sortKey !== 'totalSpending') {
                data.sort(
                    sortBy((sortKey || '') as string, order === 'desc', (a) =>
                        (a as string).toUpperCase(),
                    ),
                )
            } else {
                data.sort(
                    sortBy(sortKey as string, order === 'desc', parseInt as Primer),
                )
            }
        }

        if (query) {
            data = wildCardSearch(data, query as string)
            total = data.length
        }

        data = paginate(
            data,
            parseInt(pageSize as string),
            parseInt(pageIndex as string),
        )

        return {
            list: data,
            total: total,
        }
    }

    // ─── Mock-aware: detalle por ID (reemplaza @/server/actions/getCustomer) ───
    async getCustomerMock(id: string) {
        const user = userDetailData.find((user) => user.id === id)

        if (!user) {
            return {}
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return user as any
    }

    // ─── Métodos con repositorio real (multi-tenant) ───────────────────────────

    async getAll(ctx: OrganizationContext, params: {
        limit?: number
        offset?: number
        query?: string
        orderBy?: any
    }) {
        return customersRepository.getAll({
            organizationId: ctx.organization.id,
            ...params,
        })
    }

    async getById(ctx: OrganizationContext, id: string) {
        return customersRepository.getById(id, ctx.organization.id)
    }

    async create(ctx: OrganizationContext, data: CreateCustomerDTO, userId: string) {
        const validatedData = createCustomerSchema.parse(data)
        
        const customer = await customersRepository.create(
            ctx.organization.id,
            validatedData,
        )

        await activityLogger.log(ctx, {
            actorUserId: userId,
            action: 'CREATE',
            entityType: 'CUSTOMER',
            entityId: customer.id,
            metadata: { name: customer.name },
        })

        return customer
    }

    async update(ctx: OrganizationContext, id: string, data: UpdateCustomerDTO, userId: string) {
        const validatedData = updateCustomerSchema.parse(data)

        const customer = await customersRepository.update(id, ctx.organization.id, validatedData)

        if (customer) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'UPDATE',
                entityType: 'CUSTOMER',
                entityId: customer.id,
                metadata: { name: customer.name },
            })
        }

        return customer
    }

    async delete(ctx: OrganizationContext, id: string, userId: string) {
        const customer = await customersRepository.delete(id, ctx.organization.id)

        if (customer) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'DELETE',
                entityType: 'CUSTOMER',
                entityId: customer.id,
                metadata: { name: customer.name },
            })
        }

        return customer
    }
}

export const customersService = new CustomersService()
