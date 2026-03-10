import { NextResponse } from 'next/server'
import { contactsRepository } from '@/modules/contacts/repositories/contacts.repository'
import { withAuth } from '@/server/lib/api-guard'

export async function GET() {
    const auth = await withAuth({ requireOrganization: true })
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    
    const { organization } = auth
    const contacts = await contactsRepository.getAll(organization!.id)
    
    return NextResponse.json(contacts)
}
