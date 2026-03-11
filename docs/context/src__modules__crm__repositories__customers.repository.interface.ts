import type { CustomerUI } from '../types'
import type { CreateCustomerInput, UpdateCustomerInput } from '../contracts/customers.contract'

export interface CustomersRepositoryInterface {
  getAll(params: {
    organizationId: string
    limit?: number
    offset?: number
    query?: string
    orderBy?: any
  }): Promise<{ list: CustomerUI[]; total: number }>
  getById(id: string, organizationId: string): Promise<CustomerUI | null>
  create(organizationId: string, data: CreateCustomerInput): Promise<CustomerUI>
  update(id: string, organizationId: string, data: UpdateCustomerInput): Promise<CustomerUI | null>
  delete(id: string, organizationId: string): Promise<CustomerUI | null>
}
