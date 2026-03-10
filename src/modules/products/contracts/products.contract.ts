import { z } from 'zod'

export const productSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    price: z.string().optional().nullable(),
    createdAt: z.date(),
})

export const createProductSchema = productSchema.omit({
    id: true,
    organizationId: true,
    createdAt: true,
})

export const updateProductSchema = createProductSchema.partial()
