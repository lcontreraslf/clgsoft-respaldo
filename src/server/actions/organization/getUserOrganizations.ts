'use server'

import { db } from '../../db/client'
import { organizationMemberships, organizations } from '../../db/schema'
import { eq, and, asc } from 'drizzle-orm'
import { getCurrentUserContext } from '../../tenancy/index'

export const getUserOrganizations = async () => {
    const user = await getCurrentUserContext()
    if (!user) return []

    // Fallback Mock para entornos sin DB activa (evita ECONNREFUSED local)
    if (process.env.USE_DB !== 'true') {
        return [
            {
                id: 'org-mock-123',
                name: 'Local Mock Organization',
                slug: 'local-mock-org',
                role: 'owner',
            }
        ]
    }

    const results = await db
        .select({
            id: organizations.id,
            name: organizations.name,
            slug: organizations.slug,
            role: organizationMemberships.role,
        })
        .from(organizationMemberships)
        .innerJoin(organizations, eq(organizationMemberships.organizationId, organizations.id))
        .where(
            and(
                eq(organizationMemberships.userId, user.id),
                eq(organizations.status, 'active')
            )
        )
        .orderBy(asc(organizationMemberships.createdAt))

    return results
}
