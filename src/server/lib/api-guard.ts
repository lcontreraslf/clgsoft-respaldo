import { getAuthSession } from '@/server/auth'
import { getCurrentOrganizationContext } from '@/server/tenancy'

/**
 * Guard de Autorización Centralizado para Endpoints de API.
 * 
 * @param options - Opciones de autorización
 * @param options.requiredRole - Rol necesario ('admin', 'owner', etc). Acepta array.
 * @param options.requireOrganization - Si true, exige contexto de organización
 * @returns { session, organization } si es exitoso. De lo contrario, error y status.
 */
export async function withAuth(options?: {
    requiredRole?: string | string[]
    requireOrganization?: boolean
}) {
    // 1. Verificar sesión
    const session = await getAuthSession()
    
    if (!session || !session.user) {
        return { error: 'Unauthorized', status: 401 }
    }

    let organization = null
    let orgRole = null

    // 2. Cargar contexto de organización (si se exige)
    if (options?.requireOrganization) {
        const orgCtx = await getCurrentOrganizationContext()
        if (!orgCtx) {
            return { error: 'Organization context required', status: 403 }
        }
        organization = orgCtx.organization
        orgRole = orgCtx.role
    }

    // 3. Verificar rol (Contextual vs Global)
    if (options?.requiredRole) {
        const rolesToCheck = Array.isArray(options.requiredRole) 
            ? options.requiredRole 
            : [options.requiredRole]
        
        let hasRole = false
        
        if (options.requireOrganization && orgRole) {
            // RBAC Contextual (Evaluamos contra el rol local de la organización)
            hasRole = rolesToCheck.includes(orgRole)
        } else {
            // RBAC Global (Evaluamos contra 'session.user.authority' del JWT)
            const userRoles = session.user.authority || []
            hasRole = rolesToCheck.some(role => userRoles.includes(role))
        }
        
        if (!hasRole) {
            return { error: 'Forbidden. Requiere permisos superiores.', status: 403 }
        }
    }

    return { session, organization, role: orgRole }
}
