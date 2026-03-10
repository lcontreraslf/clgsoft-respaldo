import { z } from 'zod'
import {
    customerSchema,
    createCustomerSchema,
    updateCustomerSchema,
} from './contracts/customers.contract'

export type Customer = z.infer<typeof customerSchema>
export type CreateCustomerDTO = z.infer<typeof createCustomerSchema>
export type UpdateCustomerDTO = z.infer<typeof updateCustomerSchema>
