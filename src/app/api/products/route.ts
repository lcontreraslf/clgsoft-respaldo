import { NextResponse } from 'next/server'
import { productsRepository } from '@/modules/products/repositories/products.repository'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    
    const { organization } = auth
    const products = await productsRepository.getAll(organization!.id)
    
    return NextResponse.json(products)
}
