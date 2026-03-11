import type { CustomersRepositoryInterface } from './customers.repository.interface'
import type { CustomerUI, CreateCustomerDTO, UpdateCustomerDTO } from '../types'
import { userDetailData } from '@/mock/data/usersData'
import wildCardSearch from '@/utils/wildCardSearch'

/**
 * Implementación de Mock del Repositorio de Clientes.
 * Utiliza los datos estáticos de userDetailData.
 * 
 * NOTA: Para mantener la compatibilidad con la UI que espera tipos 'rich' del Mock,
 * devolvemos los objetos mock originales casteados como CustomerUI.
 */
export class MockCustomersRepository implements CustomersRepositoryInterface {
    async getAll(params: {
        organizationId: string
        limit?: number
        offset?: number
        query?: string
        orderBy?: any
    }): Promise<{ list: CustomerUI[]; total: number }> {
        if (!params.organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío — posible fuga multi-tenant')
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const customers = userDetailData as any[]

        let data = structuredClone(customers)

        if (params.query) {
            data = wildCardSearch(data, params.query)
        }

        const total = data.length

        const limit = params.limit ?? 10
        const offset = params.offset ?? 0
        data = data.slice(offset, offset + limit)

        return {
            list: data as unknown as CustomerUI[],
            total,
        }
    }

    async getById(id: string, organizationId: string): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en getById')
        }
        const user = userDetailData.find((u) => u.id === id)
        return user ? (user as unknown as CustomerUI) : null
    }

    async create(organizationId: string, data: CreateCustomerDTO): Promise<CustomerUI> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en create')
        }
        const newCustomer = {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date(),
        }
        return newCustomer as unknown as CustomerUI
    }

    async update(id: string, organizationId: string, data: Partial<UpdateCustomerDTO>): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en update')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        
        return {
            ...user,
            ...data,
        } as unknown as CustomerUI
    }

    async delete(id: string, organizationId: string): Promise<CustomerUI | null> {
        if (!organizationId) {
            console.warn('[MockCustomersRepository] organizationId vacío en delete')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        return user as unknown as CustomerUI
    }
}
