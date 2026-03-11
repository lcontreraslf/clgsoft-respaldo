import type { CustomersRepositoryInterface } from './customers.repository.interface'
import type { CustomerUI, CreateCustomerDTO, UpdateCustomerDTO } from '../types'
import { userDetailData } from '@/mock/data/usersData'
function mapMockCustomerToUI(user: typeof userDetailData[0]): CustomerUI {
    return {
        ...user,
        organizationId: 'mock-org-id',
        rut: '12.345.678-9',
        createdAt: new Date(),
        personalInfo: {
            ...user.personalInfo,
            title: (user.personalInfo as any).title || 'Mr.',
            address: (user.personalInfo as any).address || '',
        },
        orderHistory: (user as any).orderHistory || [],
        paymentMethod: (user as any).paymentMethod || [],
        subscription: (user as any).subscription || [],
    } as CustomerUI
}

/**
 * Implementación de Mock del Repositorio de Clientes.
 * Utiliza los datos estáticos de userDetailData.
 */
export class MockCustomersRepository implements CustomersRepositoryInterface {
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        query?: string
    }): Promise<{ list: CustomerUI[]; total: number }> {
        if (!params.organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío — posible fuga multi-tenant')
        }

        const customers = userDetailData

        let data = structuredClone(customers)

        if (params.query) {
            // @ts-expect-error wildCardSearch expects flat Record but we pass rich objects
            data = wildCardSearch(data, params.query)
        }

        const total = data.length

        const limit = params.limit ?? 10
        const offset = params.offset ?? 0
        data = data.slice(offset, offset + limit)

        return {
            list: data.map(mapMockCustomerToUI),
            total,
        }
    }

    async getById(id: string, organizationId: string): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en getById')
        }
        const user = userDetailData.find((u) => u.id === id)
        return user ? mapMockCustomerToUI(user) : null
    }

    async create(organizationId: string, data: CreateCustomerDTO): Promise<CustomerUI> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en create')
        }
        const newCustomer = {
            ...userDetailData[0], // Base for mock
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date(),
        }
        return mapMockCustomerToUI(newCustomer)
    }

    async update(id: string, organizationId: string, data: Partial<UpdateCustomerDTO>): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en update')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        
        return mapMockCustomerToUI({
            ...user,
            ...data,
        })
    }

    async delete(id: string, organizationId: string): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en delete')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        return mapMockCustomerToUI(user)
    }
}
