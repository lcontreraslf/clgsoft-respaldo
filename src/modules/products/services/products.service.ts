import { productsRepository } from '../repositories/products.repository'
import {
    createProductSchema,
    updateProductSchema,
} from '../contracts/products.contract'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'
import type { CreateProductDTO, UpdateProductDTO } from '../types'

export class ProductsService {
    async getAll(ctx: OrganizationContext) {
        return productsRepository.getAll(ctx.organization.id)
    }

    async getById(ctx: OrganizationContext, id: string) {
        return productsRepository.getById(id, ctx.organization.id)
    }

    async create(ctx: OrganizationContext, data: CreateProductDTO, userId: string) {
        const validatedData = createProductSchema.parse(data)
        
        const product = await productsRepository.create({
            ...validatedData,
            organizationId: ctx.organization.id,
        })

        await activityLogger.log(ctx, {
            actorUserId: userId,
            action: 'CREATE',
            entityType: 'PRODUCT',
            entityId: product.id,
            metadata: { name: product.name },
        })

        return product
    }

    async update(ctx: OrganizationContext, id: string, data: UpdateProductDTO, userId: string) {
        const validatedData = updateProductSchema.parse(data)

        const product = await productsRepository.update(id, ctx.organization.id, validatedData)

        if (product) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'UPDATE',
                entityType: 'PRODUCT',
                entityId: product.id,
                metadata: { name: product.name },
            })
        }

        return product
    }

    async delete(ctx: OrganizationContext, id: string, userId: string) {
        const product = await productsRepository.delete(id, ctx.organization.id)

        if (product) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'DELETE',
                entityType: 'PRODUCT',
                entityId: product.id,
                metadata: { name: product.name },
            })
        }

        return product
    }
}

export const productsService = new ProductsService()
