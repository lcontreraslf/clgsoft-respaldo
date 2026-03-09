import { logger } from '@/server/lib/logger'
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import getLogs from '@/server/actions/getLogs'
import { withAuth } from '@/server/lib/api-guard'
import { paginationSchema } from '@/lib/schemas/pagination'

export async function GET(request: NextRequest) {
    const auth = await withAuth({ requiredRole: 'admin' })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const searchParams = request.nextUrl.searchParams
    const params = paginationSchema.safeParse({
        pageIndex: Number(searchParams.get('pageIndex')) || 1,
        pageSize: Number(searchParams.get('pageSize')) || 20,
        sort: searchParams.get('sort'),
        order: searchParams.get('order'),
    })
    
    if (!params.success) {
        return NextResponse.json({ error: 'Invalid query params', status: 400 })
    }

    const { pageIndex, pageSize, sort, order } = params.data

    const filter = searchParams.get('filter') as any

    try {
        const response = await getLogs(pageIndex, pageSize, filter)
        return NextResponse.json(response)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
