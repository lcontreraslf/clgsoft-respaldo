import { db } from '@/server/db'
import { contacts } from '@/server/db/schema'
import { eq, and } from 'drizzle-orm'

export interface Contact {
    id: string
    organizationId: string
    name: string
    email: string
    createdAt: Date
}

export class ContactsRepository {
    async getAll(organizationId: string): Promise<Contact[]> {
        return db.query.contacts.findMany({
            where: eq(contacts.organizationId, organizationId)
        })
    }
    
    async getById(id: string, organizationId: string): Promise<Contact | undefined> {
        return db.query.contacts.findFirst({
            where: and(eq(contacts.id, id), eq(contacts.organizationId, organizationId))
        })
    }
    
    async create(data: Partial<Contact>, organizationId: string) {
        return db.insert(contacts).values({
            ...data,
            organizationId
        } as any)
    }
}

export const contactsRepository = new ContactsRepository()
