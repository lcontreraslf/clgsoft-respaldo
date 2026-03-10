import { NextResponse } from 'next/server'
import { productsService } from '@/modules/products/services/products.service'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    
    const { organization, session } = auth
    const products = await productsService.getAll(
        { organization: organization!, role: 'admin' }
    )
    
    return NextResponse.json(products)
}
