import { CustomersRepository } from './customers.repository'
import { MockCustomersRepository } from './customers-mock.repository'
import type { CustomersRepositoryInterface } from './customers.repository.interface'

/**
 * Factoría para el repositorio de Clientes.
 * Gestiona la selección entre la implementación Real (DB) y Mock.
 */
export function getCustomersRepository(): CustomersRepositoryInterface {
    if (process.env.USE_DB === 'true') {
        // La clase CustomersRepository de customers.repository.ts
        // debe cumplir estructuralmente con la interfaz.
        return new CustomersRepository() as unknown as CustomersRepositoryInterface
    }

    if (process.env.NODE_ENV === 'production') {
        throw new Error(
            '[CRM] USE_DB must be true in production. Mock repository is not allowed.'
        )
    }

    return new MockCustomersRepository()
}
