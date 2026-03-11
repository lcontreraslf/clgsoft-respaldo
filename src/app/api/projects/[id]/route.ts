import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { withAuth } from '@/server/lib/api-guard'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import type { OrganizationContext } from '@/server/tenancy'

export async function GET(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const id = (await params).id

    if (!auth.organization?.id) {
        return NextResponse.json({ error: 'Organization context required' }, { status: 403 })
    }

    const organizationContext: OrganizationContext = {
        organization: {
            id: auth.organization.id,
            name: (auth.organization as any).name ?? '',
            slug: (auth.organization as any).slug ?? '',
        },
        role: (auth.role as any) ?? 'viewer',
    }

    try {
        const project = await workspaceService.getProjectById(organizationContext, id)

        if (!project) {
            return NextResponse.json({ error: 'Project not found' }, { status: 404 })
        }

        return NextResponse.json(project)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
