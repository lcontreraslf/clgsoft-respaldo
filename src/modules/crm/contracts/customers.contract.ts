import { z } from 'zod'

export const customerSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    createdAt: z.date(),
})

export const createCustomerSchema = customerSchema.omit({
    id: true,
    organizationId: true,
    createdAt: true,
})

export const updateCustomerSchema = createCustomerSchema.partial()
