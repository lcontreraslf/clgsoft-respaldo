import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import getScrumboardData from '@/server/actions/getScrumboardData'
import { withAuth } from '@/server/lib/api-guard'
import { workspaceService } from '@/modules/workspace/services/workspace.service'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        const scrumboardData = workspaceService.getScrumboardDataMock()

        return NextResponse.json(scrumboardData)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
