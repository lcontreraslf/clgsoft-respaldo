import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { articleListData, articleList } from '@/mock/data/helpCenterData'
import wildCardSearch from '@/utils/wildCardSearch'
import { withAuth } from '@/server/lib/api-guard'

export async function GET(request: NextRequest) {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query')
    const topic = searchParams.get('topic')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const articles: any[] = articleListData

    try {
        if (query) {
            return NextResponse.json(wildCardSearch(articles, query))
        }

        if (topic) {
            return NextResponse.json(
                articles.filter((article) => article.category === topic),
            )
        }

        return NextResponse.json(articles)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}

import { z } from 'zod'

const deleteSchema = z.object({
    articleIds: z.array(z.string()).min(1),
})

export async function DELETE(request: NextRequest) {
    const auth = await withAuth({ requiredRole: ['admin', 'owner'] })
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        const body = await request.json()
        const validation = deleteSchema.safeParse(body)
        
        if (!validation.success) {
            return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
        }

        const { articleIds } = validation.data
        const data = articleList.getList()

        const filteredData = data.filter(
            (item) => !articleIds.includes(item.id),
        )

        articleList.setList(filteredData)

        return NextResponse.json({})
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
