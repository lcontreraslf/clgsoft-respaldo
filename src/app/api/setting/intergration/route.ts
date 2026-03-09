import { logger } from '@/server/lib/logger'
import { NextResponse } from 'next/server'
import { intergrationSettingData } from '@/mock/data/accountsData'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requiredRole: 'admin' })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    try {
        return NextResponse.json(intergrationSettingData)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
