import { getAuthSession } from '../auth'
import { db } from '../db/client'
import { organizationMemberships, organizations } from '../db/schema'
import { eq, and, asc } from 'drizzle-orm'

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
    activeTenantId?: string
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
        activeTenantId: session.user.activeTenantId,
    }
}

/**
 * Resuelve el contexto de la organización para el usuario actual.
 * Prioriza el `activeTenantId` de la sesión JWT, de lo contrario devuelve el más antiguo.
 */
export const getCurrentOrganizationContext = async (): Promise<OrganizationContext | null> => {
    const user = await getCurrentUserContext()
    if (!user) return null

    // Bypass solo en desarrollo: evita consultas a DB si no es necesario o es usuario dev
    if (process.env.NODE_ENV === 'development') {
        if (process.env.USE_DB !== 'true' || user.id === 'dev-user-id') {
            return {
                organization: {
                    id: user.activeTenantId || '00000000-0000-0000-0000-000000000001',
                    name: 'CLG Soft (Dev Mock)',
                    slug: 'clg-soft-dev',
                },
                role: 'owner',
            }
        }
    }

    const baseWhere = and(
        eq(organizationMemberships.userId, user.id),
        eq(organizations.status, 'active'),
        user.activeTenantId ? eq(organizations.id, user.activeTenantId) : undefined
    )

    const results = await db
        .select({
            membership: organizationMemberships,
            organization: organizations,
        })
        .from(organizationMemberships)
        .innerJoin(organizations, eq(organizationMemberships.organizationId, organizations.id))
        .where(baseWhere)
        .orderBy(asc(organizationMemberships.createdAt))
        .limit(1)

    const result = results[0]

    if (!result) {
        return null
    }

    return {
        organization: {
            id: result.organization.id,
            name: result.organization.name,
            slug: result.organization.slug,
        },
        role: result.membership.role as OrganizationRole,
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
