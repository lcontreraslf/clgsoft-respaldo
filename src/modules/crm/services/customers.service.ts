import { getCustomersRepository } from '../repositories'
import {
    createCustomerSchema,
    updateCustomerSchema,
} from '../contracts/customers.contract'
import { activityLogger } from '@/server/logging/activity'
import { 
    requireOrganizationContext, 
    type OrganizationContext 
} from '@/server/tenancy'
import type { CreateCustomerDTO, UpdateCustomerDTO } from '../types'
import { z } from 'zod'

export class CustomersService {
    /**
     * Obtener instancia del repositorio (Mock o DB)
     */
    private get repository() {
        return getCustomersRepository()
    }

    /**
     * Mantenido por compatibilidad con la UI.
     * Delega al repositorio real/mock según configuración.
     */
    async getCustomersMock(params: {
        [key: string]: string | string[] | undefined
    }) {
        const ctx = await requireOrganizationContext()
        
        const {
            pageIndex,
            pageSize,
            query,
        } = params

        const paginationSchema = z.object({
            limit: z.coerce.number().min(1).max(100).default(10),
            page: z.coerce.number().min(1).default(1),
        })

        const { limit, page } = paginationSchema.parse({
            limit: pageSize,
            page: pageIndex,
        })

        const offset = (page - 1) * limit

        return this.getAll(ctx, {
            limit,
            offset,
            query: query as string,
        })
    }

    /**
     * Mantenido por compatibilidad con la UI.
     * Delega al repositorio real/mock según configuración.
     */
    async getCustomerMock(id: string) {
        const ctx = await requireOrganizationContext()
        return this.getById(ctx, id)
    }

    // ─── Métodos Unificados (Delegan al Repositorio Factory) ───────────────────

    async getAll(ctx: OrganizationContext, params: {
        limit?: number
        offset?: number
        query?: string
    }) {
        return this.repository.getAll({
            organizationId: ctx.organization.id,
            ...params,
        })
    }

    async getById(ctx: OrganizationContext, id: string) {
        return this.repository.getById(id, ctx.organization.id)
    }

    async create(ctx: OrganizationContext, data: CreateCustomerDTO, userId: string) {
        const validatedData = createCustomerSchema.parse(data)
        
        const customer = await this.repository.create(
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

    async update(ctx: OrganizationContext, id: string, data: Partial<UpdateCustomerDTO>, userId: string) {
        const validatedData = updateCustomerSchema.parse(data)

        const customer = await this.repository.update(id, ctx.organization.id, validatedData)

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
        const customer = await this.repository.delete(id, ctx.organization.id)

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
