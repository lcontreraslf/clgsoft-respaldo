import { logger } from '@/server/lib/logger'
import { NextResponse, NextRequest } from 'next/server'

const BASE_PATH =
    'https://storage.googleapis.com/www.themenate.net/markdown/ecme-next'

export async function GET(request: NextRequest) {
    const mdPath = request.nextUrl.searchParams.get('mdPath')
    const mdName = request.nextUrl.searchParams.get('mdName')
    const mdPrefixPath = request.nextUrl.searchParams.get('mdPrefixPath')
    const mdType = request.nextUrl.searchParams.get('mdType')

    const allowedTypes = ['docs', 'changelog', 'guide']
    if (!mdType || !allowedTypes.includes(mdType)) {
        return NextResponse.json({ error: 'Invalid or missing mdType' }, { status: 400 })
    }

    const validPattern = /^[a-zA-Z0-9_-]+$/
    if (
        (mdPath && !validPattern.test(mdPath)) ||
        (mdName && !validPattern.test(mdName)) ||
        (mdPrefixPath && !validPattern.test(mdPrefixPath))
    ) {
        return NextResponse.json({ error: 'Invalid path parameters' }, { status: 400 })
    }

    try {
        const resp = await fetch(
            `${BASE_PATH}/${mdType}/${mdPrefixPath}/${mdPath}/${mdName}.md`,
        )

        const md = await resp.text()

        return NextResponse.json({ content: md })
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json(
            { error: 'Failed to get markdown' },
            { status: 500 },
        )
    }
}
