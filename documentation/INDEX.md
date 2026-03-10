# Índice de Archivos del Template Original — CLG Soft

Archivos removidos del proyecto activo. Disponibles para consulta
y reutilización futura.

## Páginas de Demo Archivadas

### concepts/

Demo completo del template: CRM, Orders, AI, Chat, Mail,
File Manager, Calendar, Help Center.
Ruta original: `src/app/(protected-pages)/concepts/`

### guide/

Documentación interactiva del template (changelog, component docs).
Ruta original: `src/app/(protected-pages)/guide/`

### ui-components/

Showcase/galería de 379 componentes del template.
Ruta original: `src/app/(protected-pages)/ui-components/`

### auth-variants/

15 variantes de páginas de login del template.
Auth activa del proyecto: `/sign-in` (no archivada).
Ruta original: `src/app/(protected-pages)/auth/`

### marketing/

3 sub-rutas congeladas (Etapa 2). Solo tenían redirects a /dashboards.
Ruta original: `src/app/(protected-pages)/marketing/`

### talent-hr/

3 sub-rutas congeladas (Etapa 3). Solo tenían redirects a /dashboards.
Ruta original: `src/app/(protected-pages)/talent-hr/`

## Scripts Archivados

### unify-roles.js

Script one-off de migración de roles. Ya ejecutado.

### migrate-logger.js

Script de logging para migraciones. Sin uso activo confirmado.

## Módulos Mantenidos (NO archivados)

- `modules/ecommerce-dashboard/` → activo en `dashboards/ecommerce/`
- `modules/contacts/` → potencial reutilización en `crm/`
- `modules/products/` → potencial reutilización futura
- `modules/crm/` → activo en `crm/clients/*`
- `modules/governance/` → activo en `governance/*`
- `modules/workspace/` → activo en `workspace/projects/*`
- `modules/team/` → potencial reutilización futura

## Módulos Archivados (Fase 29)

- `modules/analytics-dashboard/` → movido a `documentation/modules/analytics-dashboard/`
- `modules/customers/` → eliminado (vacío, duplicado de crm/)

## Limpieza de Rutas (Fase 29)

- Corregidos paths `/concepts/customers/*` → `/crm/clients/*`
- Eliminadas rutas huérfanas de routes.config
- Agregadas rutas físicas faltantes `/crm/clients/details/[id]` y `/crm/clients/edit/[id]`
- Grupo DASHBOARD removido del menú de navegación

## Fase 30 — Fixes Post-Auditoría v2

- Corregido `[slug]` → `[id]` en workspaceRoute.ts
- Agregada ruta `/workspace/projects` faltante
- Corregido typo `getSrcumboardMembers` → `getScrumboardMembers`
- Archivados configs de navegación huérfanos (dashboards, marketing, talent, concepts)
- Limpiado protectedRoutes legacy (uiComponents, authDemo, guide)

## Fase 31 — Eliminación de Referencias al Template Ecme

- package.json → name: "clg-soft", version: "1.0.0"
- APP_NAME → "CLG Soft"
- page-meta.config.ts → title y description actualizados
- Split.tsx → texto actualizado a español
- Landing pages archivadas en documentation/pages/landing/
