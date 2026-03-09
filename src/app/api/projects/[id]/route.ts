import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { projectListData, projectDetailsData } from '@/mock/data/projectsData'
import { withAuth } from '@/server/lib/api-guard'

export async function GET(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const id = (await params).id

    try {
        let project = projectListData.find((product) => product.id === id)

        if (!project) {
            project = projectListData[0]
        }

        return NextResponse.json({ ...projectDetailsData, ...project })
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
