import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { notificationListData } from '@/mock/data/commonData'

export async function GET() {
    try {
        const unreadNotification = notificationListData.filter(
            (notification) => !notification.readed,
        )
        return NextResponse.json({ count: unreadNotification.length })
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
