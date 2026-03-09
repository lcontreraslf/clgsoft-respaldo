import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import { articleListData, articleList } from '@/mock/data/helpCenterData'
import wildCardSearch from '@/utils/wildCardSearch'

export async function GET(request: NextRequest) {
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
        return NextResponse.json({ error: error }, { status: 500 })
    }
}

import { z } from 'zod'
import { getAuthSession } from '@/server/auth'

const deleteSchema = z.object({
    articleIds: z.array(z.string()).min(1),
})

export async function DELETE(request: NextRequest) {
    const session = await getAuthSession()
    
    // Auth Check
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Role Check (solo ADMIN puede borrar, y asumiendo roles globales o tenancy roles, limitamos a admin/roles permitidos)
    const isAdmin = session.user.authority?.includes('admin') || session.user.authority?.includes('owner')
    if (!isAdmin) {
        return NextResponse.json({ error: 'Forbidden. Requiere permisos de admin' }, { status: 403 })
    }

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
