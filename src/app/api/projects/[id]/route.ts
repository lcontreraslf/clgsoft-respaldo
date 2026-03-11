import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { projectListData, projectDetailsData } from '@/mock/data/projectsData'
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

    try {
        const project = await workspaceService.getProjectById(auth as OrganizationContext, id)

        if (!project) {
            return NextResponse.json({ error: 'Project not found' }, { status: 404 })
        }

        return NextResponse.json(project)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
