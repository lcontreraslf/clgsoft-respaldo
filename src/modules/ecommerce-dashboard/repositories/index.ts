import { EcommerceDashboardRepository } from './ecommerce-dashboard.repository'
import { MockEcommerceDashboardRepository } from './ecommerce-dashboard.repository'
import { DbEcommerceDashboardRepository } from './db-ecommerce-dashboard.repository'

/**
 * Factoría o proveedor para el repositorio del Tablero de Comercio Electrónico.
 * Gestiona la coexistencia entre las implementaciones Mock y DB.
 */
export const getEcommerceDashboardRepository = (): EcommerceDashboardRepository => {
    // Lógica para seleccionar el repositorio basado en entorno o bandera
    if (process.env.NODE_ENV === 'production' && process.env.USE_DB !== 'true') {
        throw new Error('Configuración Crítica Faltante: USE_DB debe ser true en producción.')
    }
    
    const useDb = process.env.USE_DB === 'true'
    
    if (useDb) {
        return new DbEcommerceDashboardRepository()
    }
    
    return new MockEcommerceDashboardRepository()
}
