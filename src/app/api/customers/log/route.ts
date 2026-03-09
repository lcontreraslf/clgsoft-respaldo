import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { customerActivityLog } from '@/mock/data/logData'

export async function GET() {
    try {
        return NextResponse.json(customerActivityLog)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
