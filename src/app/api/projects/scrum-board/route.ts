import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import getScrumboardData from '@/server/actions/getScrumboardData'

export async function GET() {
    try {
        const scrumboardData = await getScrumboardData()

        return NextResponse.json(scrumboardData)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
