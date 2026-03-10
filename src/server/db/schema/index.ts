/**
 * Schema Drizzle — Re-exportación por dominio
 *
 * División según decisiones técnicas aprobadas (saas-b2b-core.md §5.5):
 * - core.ts → organizations, memberships, settings
 * - crm.ts → clients
 * - workspace.ts → projects, tasks, project_members
 * - governance.ts → audit_logs, events_outbox
 */
export * from './core'
export * from './crm'
export * from './workspace'
export * from './governance'
