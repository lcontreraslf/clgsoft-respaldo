import {
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
    jsonb,
    pgEnum,
    integer,
    index,
} from 'drizzle-orm/pg-core'
import { organizations } from './core'

/**
 * Tabla de Registros de Auditoría (Audit Logs) — Append-only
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
    ip: varchar('ip', { length: 45 }),
    userAgent: text('user_agent'),
    requestId: varchar('request_id', { length: 255 }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => [
    index('audit_logs_org_created_idx').on(
        table.organizationId,
        table.createdAt,
    ),
])

/**
 * Enum para Estado de Evento Outbox
 */
export const outboxStatusEnum = pgEnum('outbox_status', [
    'pending',
    'processed',
    'failed',
])

/**
 * Tabla de Events Outbox (Workers/Async)
 */
export const eventsOutbox = pgTable('events_outbox', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .references(() => organizations.id, { onDelete: 'set null' }),
    eventType: varchar('event_type', { length: 255 }).notNull(),
    payload: jsonb('payload').notNull(),
    status: outboxStatusEnum('status').default('pending').notNull(),
    attempts: integer('attempts').default(0).notNull(),
    nextRetryAt: timestamp('next_retry_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
