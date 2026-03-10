import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { customerActivityLog } from '@/mock/data/logData'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        return NextResponse.json(customerActivityLog)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
