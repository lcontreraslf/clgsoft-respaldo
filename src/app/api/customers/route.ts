import { NextResponse } from 'next/server'
import { customersRepository } from '@/modules/customers/repositories/customers.repository'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    
    const { organization } = auth
    const customers = await customersRepository.getAll(organization!.id)
    
    return NextResponse.json(customers)
}
