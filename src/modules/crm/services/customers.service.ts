import { customersRepository } from '../repositories/customers.repository'
import {
    createCustomerSchema,
    updateCustomerSchema,
} from '../contracts/customers.contract'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'
import type { CreateCustomerDTO, UpdateCustomerDTO } from '../types'

export class CustomersService {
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
        
        const customer = await customersRepository.create({
            ...validatedData,
            organizationId: ctx.organization.id,
        })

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
