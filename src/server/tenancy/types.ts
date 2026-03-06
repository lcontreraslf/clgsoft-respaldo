/**
 * Base types for Multi-tenancy / Organizations.
 */

export type OrganizationRole = 'OWNER' | 'ADMIN' | 'MEMBER'

export interface Organization {
    id: string
    name: string
    slug: string
    logoUrl?: string
}

export interface OrganizationMembership {
    organizationId: string
    userId: string
    role: OrganizationRole
}

export interface OrgContext {
    organization: Organization
    role: OrganizationRole
}

export interface TenantContext {
    orgContext?: OrgContext
}
