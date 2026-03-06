import { eCommerceData } from '@/mocks/dashboardData'
import { EcommerceDashboardDataSchema, type EcommerceDashboardData } from '../contracts/ecommerce-dashboard.contract'

/**
 * Interfaz del Repositorio para los datos del Tablero de Comercio Electrónico.
 * Esta capa abstrae la fuente de datos (actualmente mocks, más adelante DB).
 */
export interface EcommerceDashboardRepository {
    getDashboardData(organizationId?: string): Promise<EcommerceDashboardData>
}

/**
 * Implementación de Mock (Simulacro) del repositorio del Tablero de Comercio Electrónico.
 */
export class MockEcommerceDashboardRepository implements EcommerceDashboardRepository {
    async getDashboardData(organizationId?: string): Promise<EcommerceDashboardData> {
        // En un escenario real, organizationId filtraría la consulta
        return EcommerceDashboardDataSchema.parse(eCommerceData)
    }
}

// Exportar una instancia por defecto por ahora (puede reemplazarse con DI más adelante)
export const ecommerceDashboardRepository = new MockEcommerceDashboardRepository()
