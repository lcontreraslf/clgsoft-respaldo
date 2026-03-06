import { getAuthSession } from '../auth'
import { db } from '../db/client'
import { organizationMemberships, organizations } from '../db/schema'
import { eq, and } from 'drizzle-orm'

/**
 * Tipos Principales de Multi-tenant
 */
export type OrganizationRole = 'owner' | 'admin' | 'member' | 'viewer'

export interface OrganizationContext {
    organization: {
        id: string
        name: string
        slug: string
    }
    role: OrganizationRole
}

export interface AuthenticatedUserContext {
    id: string
    email: string
    name?: string
}

/**
 * Resuelve el usuario autenticado actual desde la sesión de Auth.js.
 */
export const getCurrentUserContext = async (): Promise<AuthenticatedUserContext | null> => {
    const session = await getAuthSession()
    if (!session?.user?.id || !session?.user?.email) {
        return null
    }
    return {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name || undefined,
    }
}

/**
 * Resuelve el contexto de la organización para el usuario actual.
 * Por ahora, devuelve la primera organización a la que pertenece el usuario,
 * o puede expandirse para usar un header/cookie/subdominio.
 */
export const getCurrentOrganizationContext = async (): Promise<OrganizationContext | null> => {
    const user = await getCurrentUserContext()
    if (!user) return null

    // Intenta encontrar la membresía del usuario
    // En un SaaS real, podríamos usar un encabezado 'x-organization-id' o una propiedad de sesión
    const membership = await db.query.organizationMemberships.findFirst({
        where: eq(organizationMemberships.userId, user.id),
        with: {
            organization: true
        }
    })

    if (!membership || !membership.organization) {
        // Fallback o Mock para la fase inicial de migración
        return {
            organization: {
                id: 'mock-org-id', // Placeholder
                name: 'Mock Org',
                slug: 'mock-org'
            },
            role: 'owner'
        }
    }

    return {
        organization: {
            id: membership.organization.id,
            name: membership.organization.name,
            slug: membership.organization.slug,
        },
        role: membership.role as OrganizationRole,
    }
}

/**
 * Requiere estrictamente el contexto de la organización, lanzando un error si no se encuentra.
 */
export const requireOrganizationContext = async (): Promise<OrganizationContext> => {
    const ctx = await getCurrentOrganizationContext()
    if (!ctx) {
        throw new Error('Se requiere el contexto de la organización pero no se encontró.')
    }
    return ctx
}
