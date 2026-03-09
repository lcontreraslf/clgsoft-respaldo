import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'
import getCustomers from '@/server/actions/getCustomers'
import { z } from 'zod'
import { withAuth } from '@/server/lib/api-guard'

const querySchema = z.object({
    pageIndex: z.coerce.number().min(1).default(1),
    pageSize: z.coerce.number().min(1).max(100).default(20),
    sortKey: z.string().optional(),
    order: z.string().optional(),
    query: z.string().optional(),
})

export async function GET(request: NextRequest) {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const searchParams = request.nextUrl.searchParams

    try {
        const queryParams = {
            pageIndex: searchParams.get('pageIndex') || undefined,
            pageSize: searchParams.get('pageSize') || undefined,
            sortKey: searchParams.get('sortKey') || undefined,
            order: searchParams.get('order') || undefined,
            query: searchParams.get('query') || undefined,
        }
        
        const validated = querySchema.parse(queryParams)

        const response = await getCustomers({
            pageIndex: String(validated.pageIndex),
            pageSize: String(validated.pageSize),
            sortKey: validated.sortKey,
            order: validated.order,
            query: validated.query,
        })
        return NextResponse.json(response)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: error }, { status: 500 })
    }
}
