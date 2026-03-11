import { z } from 'zod'
import {
    customerSchema,
    createCustomerSchema,
    updateCustomerSchema,
} from './contracts/customers.contract'

export type Customer = z.infer<typeof customerSchema>
export type CreateCustomerDTO = z.infer<typeof createCustomerSchema>
export type UpdateCustomerDTO = z.infer<typeof updateCustomerSchema>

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
  orderHistory: any[]
  paymentMethod: any[]
  subscription: any[]
}
