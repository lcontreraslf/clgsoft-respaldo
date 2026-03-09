import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'

export async function POST() {
    try {
        /** implement forgot password logic here */
        return NextResponse.json(true)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
