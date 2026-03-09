import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import getSrcumboardMembers from '@/server/actions/getSrcumboardMembers'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        const scrumboardMembers = await getSrcumboardMembers()

        return NextResponse.json(scrumboardMembers)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
