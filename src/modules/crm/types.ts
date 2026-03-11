import { z } from 'zod'
import {
    customerSchema,
    createCustomerSchema,
    updateCustomerSchema,
} from './contracts/customers.contract'

export type Customer = z.infer<typeof customerSchema>
export type CreateCustomerDTO = z.infer<typeof createCustomerSchema>
export type UpdateCustomerDTO = z.infer<typeof updateCustomerSchema>

export const OrderHistorySchema = z.object({
    id: z.string(),
    item: z.string(),
    status: z.string(),
    amount: z.number(),
    date: z.number(),
})

export const PaymentMethodSchema = z.object({
    cardHolderName: z.string(),
    cardType: z.string(),
    expMonth: z.string(),
    expYear: z.string(),
    last4Number: z.string(),
    primary: z.boolean(),
})

export const SubscriptionSchema = z.object({
    plan: z.string(),
    status: z.string(),
    billing: z.string(),
    nextPaymentDate: z.number(),
    amount: z.number(),
})

export type CustomerUI = Customer & {
  firstName: string
  lastName: string
  img: string
  role: string
  status: string
  lastOnline: number
  totalSpending: number
  personalInfo: {
    location: string
    title: string
    birthday: string
    phoneNumber: string
    dialCode: string
    address: string
    postcode: string
    city: string
    country: string
    facebook: string
    twitter: string
    pinterest: string
    linkedIn: string
  }
  orderHistory: z.infer<typeof OrderHistorySchema>[]
  paymentMethod: z.infer<typeof PaymentMethodSchema>[]
  subscription: z.infer<typeof SubscriptionSchema>[]
}
