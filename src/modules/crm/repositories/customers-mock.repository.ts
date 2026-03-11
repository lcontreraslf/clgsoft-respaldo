import type { CustomersRepositoryInterface } from './customers.repository.interface'
import type { CustomerUI, CreateCustomerDTO, UpdateCustomerDTO } from '../types'
import { userDetailData } from '@/mock/data/usersData'

type MockUser = typeof userDetailData[0]

function mapMockCustomerToUI(user: MockUser): CustomerUI {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        img: user.img,
        role: user.role,
        status: user.status,
        lastOnline: user.lastOnline,
        totalSpending: user.totalSpending,
        organizationId: 'mock-org-id',
        rut: '12.345.678-9',
        createdAt: new Date(),
        personalInfo: {
            ...user.personalInfo,
            title: user.title ?? 'Mr.',
            address: user.personalInfo.address ?? '',
        },
        orderHistory: user.orderHistory ?? [],
        paymentMethod: user.paymentMethod ?? [],
        subscription: user.subscription ?? [],
    }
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
            throw new Error('organizationId is required')
        }

        const customers = userDetailData

        let data = structuredClone(customers)

        // Simulación de búsqueda si se requiere (simplificada para mock)
        if (params.query) {
           data = data.filter(c => 
               c.name.toLowerCase().includes(params.query!.toLowerCase()) ||
               c.email.toLowerCase().includes(params.query!.toLowerCase())
           )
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
            throw new Error('organizationId is required')
        }
        const user = userDetailData.find((u) => u.id === id)
        return user ? mapMockCustomerToUI(user) : null
    }

    async create(organizationId: string, data: CreateCustomerDTO): Promise<CustomerUI> {
        if (!organizationId) {
            throw new Error('organizationId is required')
        }
        const baseUser = userDetailData[0]
        const newCustomer: MockUser = {
            ...baseUser,
            ...data,
            id: crypto.randomUUID(),
        }
        return mapMockCustomerToUI(newCustomer)
    }

    async update(id: string, organizationId: string, data: Partial<UpdateCustomerDTO>): Promise<CustomerUI | null> {
        if (!organizationId) {
            throw new Error('organizationId is required')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        
        const updatedUser: MockUser = {
            ...user,
            ...data,
        } as MockUser

        return mapMockCustomerToUI(updatedUser)
    }

    async delete(id: string, organizationId: string): Promise<CustomerUI | null> {
        if (!organizationId) {
            throw new Error('organizationId is required')
        }
        const user = userDetailData.find((u) => u.id === id)
        if (!user) return null
        return mapMockCustomerToUI(user)
    }
}
