import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { conversationList } from '@/mock/data/chatData'

export async function GET(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const id = (await params).id

    try {
        const conversation = conversationList.find(
            (conversation) => conversation.id === id,
        )

        return NextResponse.json(conversation)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
