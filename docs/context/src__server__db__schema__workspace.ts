import {
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
    pgEnum,
    date,
    index,
} from 'drizzle-orm/pg-core'
import { organizations } from './core'

/**
 * Enum para Estado de Proyecto
 */
export const projectStatusEnum = pgEnum('project_status', [
    'draft',
    'active',
    'archived',
])

/**
 * Enum para Estado de Tarea
 */
export const taskStatusEnum = pgEnum('task_status', [
    'todo',
    'doing',
    'done',
])

/**
 * Enum para Prioridad de Tarea
 */
export const taskPriorityEnum = pgEnum('task_priority', [
    'low',
    'medium',
    'high',
])

/**
 * Enum para Rol en Proyecto
 */
export const projectMemberRoleEnum = pgEnum('project_member_role', [
    'manager',
    'contributor',
    'viewer',
])

/**
 * Tabla de Proyectos
 */
export const projects = pgTable('projects', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    clientId: uuid('client_id'),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    status: projectStatusEnum('status').default('draft').notNull(),
    startDate: date('start_date'),
    endDate: date('end_date'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    deletedAt: timestamp('deleted_at'),
}, (table) => [
    index('projects_org_idx').on(table.organizationId),
])

/**
 * Tabla de Tareas
 */
export const tasks = pgTable('tasks', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    projectId: uuid('project_id')
        .references(() => projects.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    status: taskStatusEnum('status').default('todo').notNull(),
    priority: taskPriorityEnum('priority').default('medium').notNull(),
    dueDate: date('due_date'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    deletedAt: timestamp('deleted_at'),
}, (table) => [
    index('tasks_org_project_status_idx').on(
        table.organizationId,
        table.projectId,
        table.status,
    ),
])

/**
 * Tabla de Miembros de Proyecto (Asignación interna)
 * Validación: todo ProjectMember debe ser un OrganizationMembership activo.
 * Esta validación vive en workspace Service, no en DB.
 */
export const projectMembers = pgTable('project_members', {
    id: uuid('id').defaultRandom().primaryKey(),
    organizationId: uuid('organization_id')
        .notNull()
        .references(() => organizations.id, { onDelete: 'cascade' }),
    projectId: uuid('project_id')
        .notNull()
        .references(() => projects.id, { onDelete: 'cascade' }),
    userId: varchar('user_id', { length: 255 }).notNull(),
    role: projectMemberRoleEnum('role').default('contributor').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => [
    index('project_members_org_idx').on(table.organizationId),
])
