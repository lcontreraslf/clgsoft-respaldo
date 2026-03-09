import { logger } from '@/server/lib/logger'
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import { searchQueryPoolData } from '@/mock/data/commonData'
import wildCardSearch from '@/utils/wildCardSearch'
import { withAuth } from '@/server/lib/api-guard'
import { paginationSchema } from '@/lib/schemas/pagination'

export async function GET(request: NextRequest) {
    const auth = await withAuth()
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query') as any

    // Validar query de búsqueda
    if (!query || query.length < 2) {
        return NextResponse.json({ error: 'Query too short', status: 400 })
    }
    
    const params = paginationSchema.safeParse({
        pageIndex: Number(searchParams.get('pageIndex')) || 1,
        pageSize: Number(searchParams.get('pageSize')) || 20,
    })
    
    if (!params.success) {
        return NextResponse.json({ error: 'Invalid query params', status: 400 })
    }

    try {
        const result = wildCardSearch(searchQueryPoolData, query, 'title')

        const categories: (string | number)[] = []

        result.forEach((elm) => {
            if (!categories.includes(elm.categoryTitle)) {
                categories.push(elm.categoryTitle)
            }
        })

        const data = categories.map((category) => {
            return {
                title: category,
                data: result
                    .filter((elm) => elm.categoryTitle === category)
                    .filter((_, index) => index < 5),
            }
        })

        return NextResponse.json(data)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
