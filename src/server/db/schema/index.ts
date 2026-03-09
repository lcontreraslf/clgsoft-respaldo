import {
    pgTable,
    text,
    timestamp,
    uniqueIndex,
    uuid,
    varchar,
    pgEnum,
    jsonb,
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

/**
 * Enum para Roles de Organización
 */
export const organizationRoleEnum = pgEnum('organization_role', [
    'owner',
    'admin',
    'member',
    'viewer',
])

/**
 * Enum para Estado de Organización
 */
export const organizationStatusEnum = pgEnum('organization_status', [
    'active',
    'suspended',
    'archived',
])

/**
 * Tabla de Organizaciones
 */
export const organizations = pgTable('organizations', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    status: organizationStatusEnum('status').default('active').notNull(),
    logoUrl: text('logo_url'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

/**
 * Tabla de Membresías de Organización
 */
export const organizationMemberships = pgTable(
    'organization_memberships',
    {
        id: uuid('id').defaultRandom().primaryKey(),
        organizationId: uuid('organization_id')
            .notNull()
            .references(() => organizations.id, { onDelete: 'cascade' }),
        userId: varchar('user_id', { length: 255 }).notNull(), // Vinculado al id de usuario de Auth.js
        role: organizationRoleEnum('role').default('member').notNull(),
        createdAt: timestamp('created_at').defaultNow().notNull(),
    },
    (table) => [
        uniqueIndex('membership_user_org_idx').on(
            table.userId,
            table.organizationId,
        ),
    ],
)

/**
 * Tabla de Configuración de Organización
 */
export const organizationSettings = pgTable('organization_settings', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .unique()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    branding: jsonb('branding').$type<{
        primaryColor?: string
        accentColor?: string
    }>(),
    activeModules: jsonb('active_modules').$type<string[]>().default([]),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

/**
 * Tabla de Registros de Auditoría (Audit Logs)
 */
export const auditLogs = pgTable('audit_logs', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id').references(() => organizations.id, {
        onDelete: 'set null',
    }),
    actorUserId: varchar('actor_user_id', { length: 255 }).notNull(),
    action: varchar('action', { length: 255 }).notNull(),
    entityType: varchar('entity_type', { length: 255 }).notNull(),
    entityId: varchar('entity_id', { length: 255 }),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

/**
 * Relaciones
 */
export const organizationsRelations = relations(organizations, ({ many, one }) => ({
    memberships: many(organizationMemberships),
    settings: one(organizationSettings, {
        fields: [organizations.id],
        references: [organizationSettings.organizationId],
    }),
}))

export const organizationMembershipsRelations = relations(organizationMemberships, ({ one }) => ({
    organization: one(organizations, {
        fields: [organizationMemberships.organizationId],
        references: [organizations.id],
    }),
}))

/**
 * Tabla de Contactos
 */
export const contacts = pgTable('contacts', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

/**
 * Tabla de Clientes
 */
export const customers = pgTable('customers', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

/**
 * Tabla de Productos
 */
export const products = pgTable('products', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    price: varchar('price', { length: 255 }), // Usamos varchar por simplicidad inicial, mock usa strings comúnmente en UI
    createdAt: timestamp('created_at').defaultNow().notNull(),
})
