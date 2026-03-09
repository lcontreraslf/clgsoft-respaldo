import { logger } from '@/server/lib/logger'
import { NextRequest, NextResponse } from 'next/server'
import { imageData, generatedImageData } from '@/mock/data/aiData'
import sleep from '@/utils/sleep'
import { withAuth } from '@/server/lib/api-guard'

export async function GET(request: NextRequest) {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    try {
        const searchParams = request.nextUrl.searchParams
        const index = parseInt(searchParams.get('index') || '0')
        const itemCount = parseInt(searchParams.get('itemCount') || '4')

        let loadable = true
        const maxGetItem = itemCount
        const count = (index - 1) * maxGetItem
        let images = imageData
        if (count >= images.length) {
            loadable = false
        }
        images = images.slice(count, index * maxGetItem)
        const response = {
            data: images,
            loadable,
        }

        return NextResponse.json(response)
    } catch (error) {
        logger.error(error, 'Error in Handler')
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    const auth = await withAuth()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const { prompt } = await req.json()

    const imageSet = generatedImageData[
        Math.floor(Math.random() * generatedImageData.length)
    ].map((img) => {
        img.prompt = prompt
        return img
    })

    await sleep(200)

    return NextResponse.json(imageSet)
}
