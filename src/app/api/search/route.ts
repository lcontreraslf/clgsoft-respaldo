import { logger } from '@/server/lib/logger'
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import { searchQueryPoolData } from '@/mock/data/commonData'
import wildCardSearch from '@/utils/wildCardSearch'
import { withAuth } from '@/server/lib/api-guard'
import { z } from 'zod'

const searchSchema = z.object({
    query: z.string().min(2, 'Query too short'),
    pageIndex: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

export async function GET(request: NextRequest) {
    const auth = await withAuth()
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries())
    const validation = searchSchema.safeParse(searchParams)

    if (!validation.success) {
        return NextResponse.json({ 
            error: validation.error.issues[0].message || 'Invalid query params', 
            status: 400 
        })
    }

    const { query } = validation.data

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
