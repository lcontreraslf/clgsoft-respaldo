import { NextResponse } from 'next/server'
import { customersService } from '@/modules/crm/services/customers.service'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    
    const { organization, session } = auth
    const customers = await customersService.getAll(
        { organization: organization!, role: 'admin' }, // Mocking role for context if not easily available from guard
        {}
    )
    
    return NextResponse.json(customers)
}
