import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { notificationSettingsData } from '@/mock/data/accountsData'

export async function GET() {
    try {
        return NextResponse.json(notificationSettingsData)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
