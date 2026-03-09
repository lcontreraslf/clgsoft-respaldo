import { getCurrentOrganizationContext } from '@/server/tenancy'

/**
 * Obtiene el filtro de organización para queries de base de datos.
 * Útil para asegurar que todas las queries incluyan organizationId.
 */
export async function getOrganizationFilter() {
    const orgCtx = await getCurrentOrganizationContext()
    
    if (!orgCtx) {
        throw new Error('Organization context required')
    }
    
    return {
        organizationId: orgCtx.organization.id
    }
}
