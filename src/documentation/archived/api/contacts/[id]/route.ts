import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { userDetailData } from '@/mock/data/usersData'
import { groupsData } from '@/mock/data/chatData'
import { withAuth } from '@/server/lib/api-guard'

export async function GET(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const id = (await params).id

    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { organization } = auth
    // TODO: Usar organization.id para filtrar datos reales

    try {
        const groupsId = ['16', '17', '18']

        const userDetails = groupsId.includes(id || '')
            ? groupsData.find((user) => user.id === id)
            : userDetailData.find((user) => user.id === id)

        return NextResponse.json(userDetails)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
