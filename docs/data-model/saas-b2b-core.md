# Modelo de Datos Core: SaaS B2B

**Proyecto:** CLG Soft — Modular Monolith Multi-tenant  
**Última actualización:** 11 de Marzo 2026

Este documento define el modelo de datos base (12 tablas) diseñado para un SaaS B2B multi-tenant que permite escalar sin reescrituras. Está optimizado para **Postgres + Drizzle**, **Auth.js v5** y aislamiento por `organization_id`.

## 1. Principios del Modelo

### 1.1 Isolation by Default

- Todas las tablas de negocio deben incluir `organization_id`.
- Ninguna query de negocio se ejecuta sin `OrganizationContext`.

### 1.2 Soft Delete

- Si la entidad es "recuperable", usar `deleted_at`.
- Nunca borrar físicamente datos críticos (clientes, proyectos, tareas, etc.) excepto logs técnicos.

### 1.3 Auditoría

- Mutaciones críticas registran un evento en `audit_logs`.
- `audit_logs` es _append-only_.

### 1.4 Preparado para Planes

- `organization_settings` soporta features y límites mediante JSONB.

---

## 2. Definición de Tablas

### Tabla 1 — `organizations` (Tenants)

- `id` (uuid pk)
- `name` (text)
- `slug` (text unique) — usado para routing/subdominio
- `created_at`, `updated_at`

### Tabla 2 — `users` (Identity)

- `id` (uuid pk) — Mapeado con `session.user.id` de Auth.js
- `email` (text unique)
- `name` (text nullable)
- `avatar_url` (text nullable)
- `created_at`, `updated_at`

### Tabla 3 — `organization_memberships`

- `id` (uuid pk)
- `organization_id` (fk organizations.id)
- `user_id` (fk users.id)
- `role` (enum: owner/admin/member/viewer)
- `created_at`

### Tabla 4 — `organization_settings`

- `id` (uuid pk)
- `organization_id` (fk unique -> organizations.id)
- `branding` (jsonb) — logo, colores, etc.
- `features` (jsonb) — feature flags por plan
- `limits` (jsonb) — cuotas: usuarios, storage, etc.
- `created_at`, `updated_at`

### Tabla 5 — `audit_logs`

- `id` (uuid pk)
- `organization_id` (fk organizations.id)
- `actor_user_id` (fk users.id nullable)
- `action` (text) — "client.create", "project.update", etc.
- `entity_type` (text) — "client", "project"
- `entity_id` (uuid/text)
- `metadata` (jsonb) — before/after patch
- `ip`, `user_agent`, `request_id` (información de traza)
- `created_at`

### Tabla 6 — `clients` (Primer hito de dominio)

- `id` (uuid pk)
- `organization_id` (fk organizations.id)
- `name` (text)
- `rut` (text) — Campo rut implementado con validación Módulo 11 y normalización automática. Formato de almacenamiento: sin puntos, con guión (ej: 76354771-K).
- `email`, `phone`, `notes` (text nullable)
- `created_at`, `updated_at`, `deleted_at`

### Tabla 7 — `projects`

- `id` (uuid pk)
- `organization_id`
- `client_id` (fk clients.id nullable)
- `name` (text)
- `status` (enum: draft/active/archived)
- `start_date`, `end_date` (date nullable)
- `created_at`, `updated_at`, `deleted_at`

### Tabla 8 — `tasks`

- `id` (uuid pk)
- `organization_id`, `project_id`
- `title` (text)
- `description` (text nullable)
- `status` (todo/doing/done)
- `priority` (low/med/high)
- `due_date` (date nullable)
- `created_at`, `updated_at`, `deleted_at`

### Tabla 9 — `project_members` (Asignación interna)

- `id` (uuid pk)
- `organization_id`, `project_id`, `user_id`
- `role` (manager/contributor/viewer)
- `created_at`

### Tabla 10 — `time_entries` (Work logs)

- `id` (uuid pk)
- `organization_id`, `user_id`, `project_id`, `task_id`
- `started_at`, `ended_at` (timestamp)
- `duration_minutes` (int nullable)
- `notes` (text nullable)
- `created_at`, `updated_at`, `deleted_at`

### Tabla 11 — `documents` (Storage)

- `id` (uuid pk)
- `organization_id`, `client_id`, `project_id`
- `uploaded_by_user_id`
- `filename`, `mime_type` (text)
- `size_bytes` (bigint)
- `storage_provider` (r2/s3/local), `storage_key`
- `created_at`, `deleted_at`

### Tabla 12 — `events_outbox` (Workers/Async)

- `id` (uuid pk)
- `organization_id`, `event_type`, `payload` (jsonb)
- `status` (pending/processed/failed), `attempts`, `next_retry_at`
- `created_at`, `updated_at`

---

## 3. Relaciones Críticas

- **organizations** 1—N **everything** (vía `organization_id`).
- **users** 1—N **memberships**.
- **clients** 1—N **projects**.
- **projects** 1—N **tasks/members**.
- **tasks** 1—N **time_entries**.

---

## 4. Orden de Implementación (Product First)

1. `clients` (CRUD + Audit Logs)
2. `projects` (Asignación de miembros)
3. `tasks` (Kanban simple)
4. `time_entries` (Valor real del SaaS)
5. `documents` (Storage real)
6. `outbox` + Workers (Emails/Reportes/Webhooks)

---

_Referencia para el desarrollo del primer módulo real: `clients`._

---

## 5. Decisiones Técnicas Aprobadas (Revisión Arquitectónica)

### 5.1 Índices Compuestos (Crítico para Escalabilidad)

Obligatorios en todas las tablas al implementar schema Drizzle:

- **Todas las tablas:** índice compuesto `(organization_id, id)`
- **Task:** índice compuesto `(organization_id, project_id, status)`
- **AuditLog:** índice compuesto `(organization_id, created_at)`
- **Client:** índice compuesto `(organization_id, rut)`

### 5.2 Campos Adicionales Aprobados

- **OrganizationSettings:** agregar `timezone` (default: `'America/Santiago'`) y `currency` (default: `'CLP'`)
- **Document:** agregar `checksum` varchar(64) para verificación SHA-256 e integridad de archivos en storage

### 5.3 Localización Chile — RUT

- Almacenar RUT sin puntos ni guión en DB (ej: `12345678K`)
- Validación de formato y dígito verificador en capa Zod (contracts)
- NO validar RUT en constraints de DB, solo en aplicación
- Facilita búsquedas y evita inconsistencias de formato

### 5.4 Validación de Negocio — ProjectMember

- Todo `ProjectMember` debe ser obligatoriamente un `OrganizationMembership` activo
- Esta validación vive en workspace Service, no en DB
- El Service debe verificar membresía antes de crear `ProjectMember`

### 5.5 Schema Drizzle — División por Dominio

Al implementar la DB, dividir `src/server/db/schema/` así:

- `core.ts` → organizations, users, memberships, settings
- `crm.ts` → clients
- `workspace.ts` → projects, tasks, project_members, time_entries
- `governance.ts` → audit_logs, events_outbox

### 5.6 Ejemplo de Implementación Cliente (Chile)

```typescript
// src/server/db/schema/crm.ts
export const clients = pgTable("crm_clients", {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
        .references(() => organizations.id).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    rut: varchar("rut", { length: 12 }),  // Formato: 12345678K
    giro: text("giro"),                    // Actividad económica SII
    email: varchar("email", { length: 255 }),
    phone: varchar("phone", { length: 20 }),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
    deletedAt: timestamp("deleted_at"),
}, (table) => ({
    orgIdx: index("clients_org_idx").on(table.organizationId),
    rutIdx: index("clients_rut_idx").on(table.organizationId, table.rut),
}))
```

