import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import getScrumboardMembers from '@/server/actions/getScrumboardMembers'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error)
        return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        const organizationId = auth.organization?.id ?? ''
        const scrumboardMembers = await getScrumboardMembers(organizationId)

        return NextResponse.json(scrumboardMembers)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        )
    }
}
