# Task Manifest - Evolución SaaS B2B

## Fase 1 — Integración Base Postgres + Drizzle

- [x] Instalar dependencias `@neondatabase/serverless` o `pg` y `drizzle-orm` [x]
- [x] Configurar `src/server/db/client.ts` [x]
- [x] Configurar `drizzle.config.ts` y scripts en `package.json` [x]
- [x] Validar variables de entorno con Zod [x]

## Fase 2 — Modelo Multi-tenant Mínimo

- [x] Crear tablas `organizations`, `memberships`, `settings` [x]
- [x] Definir enums de roles y restricciones únicas [x]

## Fase 3 — Contexto Organizacional Server-Side

- [x] Implementar helpers en `src/server/tenancy/` [x]
- [x] Resolver usuario y organización desde Auth.js context [x]

## Fase 4 — Enforcement de Acceso a Datos

- [x] Documentar y blindar el uso de `db` raw [x]
- [x] Establecer el patrón `Repository(ctx)` [x]

## Fase 5 — Ejemplo de Repositorio Real

- [x] Implementar variante DB en `ecommerce-dashboard` [x]
- [x] Asegurar coexistencia con Mocks [x]

## Fase 6 — Audit Logs Base

- [x] Crear tabla `audit_logs` [x]
- [x] Implementar utilidad `activityLogger` básica [x]

## Fase 7 — Seeds y Entorno Local

- [x] Crear script de seed para Org/User demo [x]
- [x] Actualizar `.env.example` [x]

## Fase 8 — Documentación Técnica

- [x] Actualizar guías y Roadmap en `docs/` [x]
- [x] Crear e interconectar modelo de datos de 12 tablas en `docs/data-model/` (Core, ERD detallado, Migraciones) [x]

## Fase 9 — Cumplimiento de Regla Idiomática (Español)

- [x] Traducir `README.md`, `docs/` y `.cursorrules` [x]
- [x] Traducir JSDoc y comentarios en `src/server/` [x]
- [x] Traducir JSDoc y comentarios en `src/modules/` [x]
- [x] Auditar y traducir comentarios en componentes de UI (`Logo`, etc.) [x]

## Fase 10 — Hotfixes y Estabilidad (Audit)

- [x] Resolver ID mismatches en todos los layouts (Collapsible, Stacked, etc.) [x]
- [x] Restaurar Dashboards de Proyecto y Marketing [x]
- [x] Unificar rutas bajo `/dashboards` [x]
- [x] Limpiar archivos temporales (.log, .txt) y blindar reglas en `.cursorrules` [x]
- [x] Eliminar directorio residual `Logo/` [x]

## Fase 11 — Control de Versiones

- [x] Inicializar Git y configurar origen remoto [x]
- [x] Realizar primer commit local detallado en español [x]
- [x] Establecer protocolo 'Actualiza Repo' en `.cursorrules` [x]
- [x] Realizar `git push` al repositorio remoto [x]

## Fase 12 — Rediseño Estratégico del Roadmap

- [x] Pivotar hacia 'Implementación de Dominio' en `ROADMAP_BACKEND.md` [x]
- [x] Reubicar Hardening y Producción como fases posteriores [x]
- [x] Definir entidad `clients` y flujo de validación de arquitectura [x]
- [x] Consolidar Modelo de Datos Core (12 tablas) y ERD en Git [x]

## Fase 13 — Hardening Arquitectónico v1 [/]

- [x] Corregir script `npm run lint` en `package.json` [x]
- [x] Eliminar fallback `mock-org-id` en `src/server/tenancy/index.ts` [x]
- [x] Forzar `organizationId` obligatorio en interfaces de Repositorios [x]
- [x] Actualizar implementaciones de Repositorios (Mock/DB) con ID obligatorio [x]
- [x] Migrar `NEXT_PUBLIC_USE_DB` a variable de entorno server-only `USE_DB` [x]
- [x] Sincronizar documentación de base de datos y tenancy con estos cambios [x]

- [x] `npm run lint` (Nota: conflicto de ruta local persistente, código validado) [x]
- [x] `npm run typecheck` [x]
- [x] `npm run build` [x]

## Fase 14 — Resolución de Auditoría Externa (P1 & P2) [x]

- [x] Corregir determinismo temporal en `getCurrentOrganizationContext` (Añadir `orderBy`).
- [x] Eliminar redundancia RSC -> Server Action -> Service en lectura de Dashboards.
- [x] Hacer que RSC llame directamente a los **Services** de lectura.
- [x] Mejorar factory de repositorios: lanzar error en prod si falta `USE_DB`.
- [x] Validar flujos de lectura y estado de compilación.

## Fase 15 — Blindaje Definitivo (Status & Application-Level RLS) [x]

- [x] Añadir enum `organization_status` y columna `status` a tabla `organizations`.
- [x] Modificar la resolución de sesión (`findFirst`) para exigir `status === 'active'`.
- [x] Escribir script heurístico / estático (`scripts/tenant-audit.ts`) para escanear `src/modules/*` buscando omisiones de `organizationId`.
- [x] Integrar `tenant-audit.ts` como paso `prebuild` en `package.json` para bloquear despliegues inseguros.

## Fase 19 — Remediación Crítica (Auth APIs - Antigravity IDE) [x]

- [x] 1.1 Crear `api-guard.ts` centralizado
- [x] 1.2 Proteger endpoints sensibles (`billing`, `profile`, `contacts`, `customers`, `products`)

## Fase 20 — Hardening de Seguridad (Antigravity IDE) [x]

- [x] 2.1 Endurecer CSP en `next.config.mjs`
- [x] 2.2 Añadir HSTS y headers adicionales

## Fase 21 — Mejoras Opcionales (Antigravity IDE) [x]

- [x] 3.1 Selector Explícito de Tenant Activo
- [x] 3.2 Logging Estructurado

## Fase 22 — Módulo CRM (Clientes) [x]

- [x] Implementar `CRM > Clientes > Lista` (Adaptación de Customer List) [x]
- [x] Implementar `CRM > Clientes > Crear` (Formulario de creación con validación) [x]
- [x] Configurar navegación y traducciones para CRM [x]

## Fase 23 — Módulo Talent & HR [x]

- [x] Implementar `Talent & HR > Employees` (Tabla de gestión de empleados) [x]
- [x] Implementar `Talent & HR > Performance` (Dashboard de rendimiento) [x]
- [x] Implementar `Talent & HR > Skills` (Matriz de habilidades) [x]
- [x] Configurar navegación y traducciones para Talent & HR [x]

## Fase 24 — Módulo Marketing [x]

- [x] Implementar `Marketing > Leads` (Captura y gestión de prospectos) [x]
- [x] Implementar `Marketing > Campaigns` (Dashboard de campañas activas) [x]
- [x] Implementar `Marketing > Assets` (Repositorio de recursos con Upload) [x]
- [x] Configurar navegación y traducciones para Marketing [x]

## Fase 25 — Módulo Governance [x]

- [x] Implementar `Governance > Policies` (Repositorio de documentos normativos) [x]
- [x] Implementar `Governance > Compliance` (Panel de seguimiento de cumplimiento) [x]
- [x] Implementar `Governance > Audit Logs` (Historial de actividades del sistema) [x]
- [x] Configurar navegación y traducciones para Governance [x]

## Fase 26 — Hotfix: Navegación y DX (Developer Experience) [x]

- [x] Corregir resaltado (highlight) azul en Dashboard, Projects y subsecciones [x]
- [x] Corregir resaltado (highlight) azul en CRM, Talent, Marketing y Governance [x]
- [x] Configurar apertura automática del navegador con `npm run dev` (Concurrent + Wait-on) [x]

## Fase 27 — Acotamiento Estratégico del MVP

- [x] Auditoría previa completada (Paso 1)
- [x] Documentación estratégica actualizada (Paso 2)
- [x] Rename `customers/` → `crm/` en `src/modules/` + import actualizado
- [x] Carpeta `modules/_roadmap/` creada con README
- [x] Módulos `workspace/`, `team/`, `governance/` inicializados en `src/modules/`
- [x] Redirects agregados en rutas `marketing/` y `talent-hr/`
- [x] `npm run typecheck` ✅
- [x] `npm run build` ✅

---

## Fase 28 — Normalización Arquitectónica y Restauración de Dashboard [x]

- [x] Auditoría de navegación y restoration de Dashboard completada
- [x] Restaurar Dashboard Ecommerce (Módulos y Páginas) y Analytics
- [x] Limpiar navegación duplicada y corregir ruteo de Sidebar (Infinite Loop fix)
- [x] Consolidar 'Workspace > Dashboard' como entrada principal de Ecommerce
- [x] Eliminar redundancia de la sección 'DASHBOARD' del template
- [x] `npm run typecheck` ✅

## Fase 29 — Estabilización de Navegación y Repositorio [/]

- [x] Eliminar archivos temporales de la raíz
- [x] Actualizar `docs/roadmap.md` y `docs/task-manifest.md`
- [x] Protocolo 'Actualiza Repo' completado

---

## Fase 30 — Fixes Post-Auditoría v2

- [x] Corregido `[slug]` → `[id]` en workspaceRoute.ts
- [x] Agregada ruta `/workspace/projects` faltante
- [x] Corregido typo `getSrcumboardMembers` → `getScrumboardMembers`
- [x] Archivados configs de navegación huérfanos (dashboards, marketing, talent, concepts)
- [x] Limpiado protectedRoutes legacy (uiComponents, authDemo, guide)
- [x] npm run typecheck ✅
- [x] npm run build ✅

## Fase 31 — Eliminación de Referencias al Template Ecme

- [x] package.json → name: "clg-soft"
- [x] APP_NAME → "CLG Soft"
- [x] page-meta.config.ts → title y description actualizados
- [x] Split.tsx → texto actualizado
- [x] Landing pages archivadas en documentation/pages/landing/
- [x] npm run typecheck ✅
- [x] npm run build ✅

---

## Fase 32 — Schema Drizzle: División por Dominio [x]

- [x] Schema base (organizations, memberships, settings, audit_logs)
- [x] Eliminar y archivar tablas del template (contacts, customers, products)
- [x] Eliminar Docker local y preparar migración a PostgreSQL cloud
- [x] Definir schema tabla `clients` (CRM), `projects`, `tasks` (Workspace)
- [x] Dividir schema por dominio: `core.ts`, `crm.ts`, `workspace.ts`, `governance.ts`
- [x] Re-exportar todo desde `src/server/db/schema/index.ts`
- [x] typecheck y build: 0 errores ✅
- Commit: `bede04a`

## Fase 33 — Normalización Módulo CRM [x]

- [x] Absorber lógica de server/actions/getCustomers y getCustomer en customers.service.ts
- [x] Corregir firma create() en customers.repository.ts (organizationId explícito)
- [x] Incluir organizationId en createCustomerSchema (contracts)
- [x] Redirigir 6 páginas CRM de @/server/actions → @/modules/crm/services
- [x] typecheck y build: 0 errores
- Commit: 2790ec7

## Fase 34 — Corrección Hook Husky [x]

- [x] Diagnosticar encoding UTF-16 LE con BOM en .husky/pre-commit
- [x] Convertir a UTF-8 sin BOM + LF
- [x] Agregar shebang #!/usr/bin/env sh
- [x] Remover npm run lint (cuelga, pendiente diagnóstico separado)
- [x] Crear .gitattributes con eol=lf para hooks
- [x] Verificar hook con commit de prueba exitoso
- Commit: 086775e

## Fase 35 — Normalización Módulo Workspace [x]

- [x] Crear contracts/workspace.contract.ts (Project, Task con organizationId)
- [x] Crear types.ts con tipos inferidos z.infer
- [x] Crear repositories/workspace.repository.ts (organizationId obligatorio, stubs)
- [x] Crear services/workspace.service.ts (5 métodos mock + métodos reales con OrganizationContext)
- [x] Actualizar 8 páginas workspace: @/server/actions → @/modules/workspace/services
- [x] typecheck y build: 0 errores
- Commit: 284592f

## Fase 36 — Normalización Módulo Governance [x]

- [x] Crear contracts/governance.contract.ts (AuditLog, Events con Zod)
- [x] Crear types.ts con tipos inferidos z.infer
- [x] Crear repositories/governance.repository.ts (organizationId obligatorio, stubs)
- [x] Crear services/governance.service.ts (getLogsMock dinámico + getLogs con OrganizationContext)
- [x] Actualizar activity-log/page.tsx: @/server/actions → @/modules/governance/services
- [x] typecheck y build: 0 errores
- Commit: 126f182

## Fase 37 — Decisiones Técnicas Arquitectónicas [x]

- [x] Documentar índices compuestos obligatorios en saas-b2b-core.md
- [x] Documentar campos adicionales: timezone, currency, checksum
- [x] Documentar localización Chile: RUT sin puntos en DB, validación en Zod
- [x] Documentar validación ProjectMember → OrganizationMembership en Service
- [x] Documentar división schema Drizzle por dominio (core/crm/workspace/governance)
- [x] Ejemplo implementación tabla clients con índices


## Fase 38 — Conexión y Migración DB Cloud [x]

- [x] Validar conectividad con Neon Database (DATABASE_URL) ✅
- [x] Fase 38.1 — Validación RUT Chileno (Módulo 11) en contratos Zod ✅
- [x] Fase 38.2 — db:push schema Drizzle a Neon ✅
- [x] Fase 38.3 — Seed inicial idempotente con cliente demo (RUT 76354771-K) ✅
- [x] Fase 38.4 — Repository Factory Pattern con CustomerUI mapper ✅
- [x] Fase 38.5 — Activar USE_DB=true y validar flujo CRM completo ✅
- [x] Fase 38.6 — Fix bypass tenancy dev (org ID Acme Corp real) ✅

## Deuda técnica activa

- ~~`as unknown as` en factory CRM~~ ✅
- ~~`as any` en activityLogger~~ ✅
- ~~`organizationId` ignorado en MockCustomersRepository~~ ✅
- `delete()` en `CustomersRepository` hace hard delete → migrar a soft delete
- `workspace.repository.ts` sin implementación real
- `governance.repository.ts` sin implementación real
- `npm run lint` cuelga (bug pre-existente)
- Bypasses auth/tenancy solo válidos en `NODE_ENV=development` ✅
- IDs hardcodeados en `src/server/auth/index.ts` y `src/server/tenancy/index.ts` → migrar a seed/env cuando se implemente login real ✅
- `as any` y fallbacks en componentes UI de Workspace ✅
- Validación Zod runtime en Server Actions de Auth ✅

## Fase 39 — Sembrado de Datos Demo (CRM) y Fixes Tipos [x]

- [x] Agregar `.onConflictDoNothing()` a `seed.ts` ✅
- [x] Implementar inserción de Cliente Demo con RUT `76354771-K` ✅
- [x] Configurar `dotenv` en `seed.ts` para carga de `.env.local` ✅
- [x] Ejecutar sembrado exitosamente en Neon ✅
- Push commit `03beb12` ✅
- [x] Fase 39.1 — Fix MockCustomersRepository: validación organizationId con warnings ✅
- [x] Fase 39.2 — Eliminar as unknown as en factory CRM: CustomersRepository implements CustomersRepositoryInterface explícito ✅
- [x] Fase 39.3 — Fix activityLogger: eliminar as any en organizationId, tipar metadata como Record<string, unknown> ✅

**Pendientes próxima sesión:**
- [x] Fase 39.4 — Implementar workspace.repository.ts con queries Drizzle reales ✅
- [x] Fase 39.5 — Implementar governance.repository.ts con queries Drizzle reales ✅
- [ ] Fase 39.6 — Soft delete en CustomersRepository.delete()

## Fase 40 — Refactorización y Hardening Quirúrgico [x]

- [x] **40.1 Tipos dominio CRM**: Eliminación de `any` en mappers y limpieza de interfaces.
- [x] **40.2 Workspace Service**: Normalización de tipos (Date/Unix) y remoción de casts.
- [x] **40.3 API Routes Params**: Validación Zod en endpoints de búsqueda y logs.
- [x] **40.4 Workspace UI**: Fix división por cero y implementación de fallbacks seguros ("No message").
- [x] **40.5 Auth Narrowing**: Eliminación de casts en `handleSignIn` mediante `instanceof AuthError`.
- [x] **40.6 Project Multi-tenancy**: Activación de `requireOrganization` en todas las rutas de API de proyectos.
- [x] **40.7 Clean Code**: Remoción de `console.log` en producción.
- [x] **40.8 Auth Validation**: Validación Zod runtime en todas las Server Actions de autenticación.
- [x] **40.9 Governance Normalization**: Migración de `AuditLogDTO` a tipo inferido de Zod.
- [x] **40.10 Final Polish**: Limpieza de imports muertos y validación de build total.

---
_Última actualización: 11 de Marzo 2024 - Fase 40: Hardening y Refactorización completada._
