import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { notificationListData } from '@/mock/data/commonData'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth()
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    try {
        const unreadNotification = notificationListData.filter(
            (notification) => !notification.readed,
        )
        return NextResponse.json({ count: unreadNotification.length })
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
