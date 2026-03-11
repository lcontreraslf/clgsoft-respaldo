import { logger } from '@/server/lib/logger'
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server'
import getLogs from '@/server/actions/getLogs'
import { withAuth } from '@/server/lib/api-guard'
import { z } from 'zod'

const logsSchema = z.object({
    pageIndex: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.string().optional(),
    order: z.enum(['asc', 'desc']).optional(),
    filter: z.preprocess((val) => {
        if (typeof val === 'string') return val.split(',')
        return val
    }, z.array(z.string()).optional().default([])),
})

export async function GET(request: NextRequest) {
    const auth = await withAuth({ requiredRole: 'admin' })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries())
    const validation = logsSchema.safeParse(searchParams)
    
    if (!validation.success) {
        return NextResponse.json({ error: 'Invalid query params', status: 400 })
    }

    const { pageIndex, pageSize, sort, order, filter } = validation.data

    try {
        const response = await getLogs(pageIndex, pageSize, filter)
        return NextResponse.json(response)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
