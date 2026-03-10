import {
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
    index,
} from 'drizzle-orm/pg-core'
import { organizations } from './core'

/**
 * Tabla de Clientes (CRM)
 * - RUT almacenado sin puntos ni guión (ej: 12345678K)
 * - Validación de formato/dígito verificador en capa Zod (contracts)
 * - Soft delete via deleted_at
 */
export const clients = pgTable('crm_clients', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    rut: varchar('rut', { length: 12 }),
    giro: text('giro'),
    email: varchar('email', { length: 255 }),
    phone: varchar('phone', { length: 20 }),
    notes: text('notes'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    deletedAt: timestamp('deleted_at'),
}, (table) => [
    index('clients_org_idx').on(table.organizationId),
    index('clients_rut_idx').on(table.organizationId, table.rut),
])
