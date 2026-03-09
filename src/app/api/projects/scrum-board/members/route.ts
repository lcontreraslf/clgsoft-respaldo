import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import getSrcumboardMembers from '@/server/actions/getSrcumboardMembers'

export async function GET() {
    try {
        const scrumboardMembers = await getSrcumboardMembers()

        return NextResponse.json(scrumboardMembers)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
