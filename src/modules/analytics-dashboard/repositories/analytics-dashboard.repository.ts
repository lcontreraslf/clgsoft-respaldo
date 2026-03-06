import { analyticsData } from '@/mocks/dashboardData'
import { AnalyticsDashboardDataSchema, type AnalyticsDashboardData } from '../contracts/analytics-dashboard.contract'

/**
 * Interfaz del Repositorio para los datos del Tablero de Analítica.
 */
export interface AnalyticsDashboardRepository {
    getDashboardData(organizationId?: string): Promise<AnalyticsDashboardData>
}

/**
 * Implementación de Mock (Simulacro) del repositorio del Tablero de Analítica.
 */
export class MockAnalyticsDashboardRepository implements AnalyticsDashboardRepository {
    async getDashboardData(organizationId?: string): Promise<AnalyticsDashboardData> {
        // En un escenario real, organizationId filtraría la consulta
        return AnalyticsDashboardDataSchema.parse(analyticsData)
    }
}

export const analyticsDashboardRepository = new MockAnalyticsDashboardRepository()
