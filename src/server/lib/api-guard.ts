import { getAuthSession } from '@/server/auth'

/**
 * Guard de Autorización Centralizado para Endpoints de API.
 * 
 * @param requiredRole - (Opcional) Rol necesario para autorizar la ruta. 
 * Si pasas un array, el usuario debe tener al menos uno de esos roles.
 * @returns { session } si es exitoso. De lo contrario, un error y status recomendados.
 */
export async function withAuth(requiredRole?: string | string[]) {
    const session = await getAuthSession()
    
    if (!session || !session.user) {
        return { error: 'Unauthorized', status: 401 }
    }

    if (requiredRole) {
        const rolesToCheck = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
        const userRoles = session.user.authority || []
        
        const hasRole = rolesToCheck.some((role) => userRoles.includes(role))
        
        if (!hasRole) {
            return { error: 'Forbidden. Requiere permisos superiores.', status: 403 }
        }
    }

    return { session }
}
