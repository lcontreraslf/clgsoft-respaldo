# Roadmap Técnico: Evolución Backend SaaS

Este documento define la estrategia técnica y el camino de evolución para el backend de la plataforma, basado en una arquitectura de **Monolito Modular** multi-tenant.

> **Nota:** Para el seguimiento granular y táctico de cada fase sprint a sprint, consulta el [**Task Manifest (Seguimiento de Fases)**](file:///c:/clg-soft/docs/task-manifest.md).

## 1. Estado Actual del Sistema

El proyecto ha superado la fase de prototipado y cuenta con una base sólida para escalar.

**Stack Tecnológico:**

- **Framework:** Next.js 15.1+ (App Router) & React 19.
- **Lenguaje:** TypeScript 5.7+ (Strict Mode).
- **Estilos:** Tailwind CSS 4.
- **Auth:** Auth.js v5 (Beta).
- **ORM:** Drizzle ORM con Postgres.js.
- **Infraestructura:** Docker + Kamal (Ready for Deployment).

- **Multi-tenancy:** Aislamiento de datos mediante `organization_id` estricto (no opcional).
- **Contexto Server-Side:** Resolución automática y obligatoria de Tenant y Usuario.
- **Hardening v1 (Auditoría Externa):** Eliminación de fallbacks de seguridad (`mock-org-id`) y migración a variables de servidor (`USE_DB`).
- **Remediación (Fases 16-21):** Hardening Codex & Antigravity IDE completado (RBAC, API Guards, CSP, Tenant Switcher, Logging Estructurado).
- **Expansión de Dominio (Fases 22-26):** Implementación de módulos CRM, Talent & HR, Marketing y Governance.
- **Navegación & DX:** Sistema de rutas unificado y automatización del entorno de desarrollo.
- **Patrón Repository:** Capa de acceso a datos blindada y tipada para multi-tenancy.
- **Auditoría Codex Fase 40:** Eliminación masiva de `any`, validación Zod runtime, limpieza de `console.log`, y guards de API fortalecidos.
- **Auditoría Antigravity Fase 41:** Hardening de tipado, multi-tenancy en mocks, union types para estados/prioridades y esquemas centralizados en contratos.
- **Repositorios Workspace & Governance:** Implementación real con Drizzle ORM completada y verificada.

---

## 2. Principios Arquitectónicos

1. **Isolation by Default:** Ninguna tabla de negocio existe sin relación directa a una `organization_id`.
2. **Repository Pattern:** Los `services` y `RSC` nunca invocan a la `db` directamente; siempre a través de un `repository`.
3. **Zod Contracts:** Validación estricta en la entrada (API/Actions) y salida (DTOs).
4. **Server-Side Truth:** La resolución de permisos y contexto ocurre exclusivamente en el servidor.

---

## 3. Fase Actual — MVP Productivo (Etapa 1)

> **Principio rector:** "Un software con 3 módulos completos y usuarios reales
> vale más que 8 módulos a medio terminar. Construir para el caso real,
> no para el caso imaginario."

### Estado Actual del Proyecto (Post Fase 31)

#### Base consolidada

- ✅ Arquitectura modular limpia
- ✅ Identidad CLG Soft aplicada
- ✅ Multi-tenancy implementado
- ✅ Auth.js y Drizzle ORM instalados
- ✅ Patrón page → service → repository → DB funcionando en producción
- ✅ Primer flujo completo CRM validado end-to-end con datos reales
- ✅ `USE_DB=true` activo y estable

---

#### Etapa 1 — Conectar la DB (Completada)

**Fase 39 — Soft delete en CustomersRepository.delete()**

- ✅ Implementar borrado lógico
- ✅ Actualizar listados para omitir registros eliminados (isNull deletedAt)

**Fase 40 roadmap — Login real con Auth.js (eliminar bypasses de desarrollo) — PENDIENTE**

- [ ] Remover bypass hardcodeado
- [ ] Conectar Auth.js a DB
- [ ] Sesiones reales de usuario

**Fase 41 roadmap — CRUD completo CRM desde UI conectado a DB — PENDIENTE**

- [ ] Conectar actions de UI a endpoint o repository DB
- [ ] Validar UI
- [ ] Auditoría de base de datos a nivel de tabla

---

#### Etapa 2 — Expansión de Dominio

**Fase 35 — Schema + Módulo Workspace/Projects**

- ✅ Repositorio Drizzle real implementado
- [ ] CRUD proyectos con miembros (Service y UI conectados a DB PENDIENTE)

**Fase 36 — Schema + Módulo Workspace/Tasks**

- ✅ Repositorio Drizzle real implementado
- [ ] Kanban funcional con datos reales (PENDIENTE)
- [ ] Estados: todo/doing/done

**Fase 37 — Governance Real**

- ✅ Repositorio Drizzle real implementado
- [ ] Registro automático de mutaciones CRM (Conexión PENDIENTE)
- [ ] UI de audit logs con datos reales (PENDIENTE)

---

#### Etapa 3 — Hardening para Producción

**Fase 38 — Seguridad**

- [ ] Fix endpoints auth (forgot/reset/sign-up)
- [ ] Zod en todos los endpoints API
- [ ] `requireOrganizationContext()` en todas las páginas

**Fase 39 — Observabilidad**

- [ ] Logging estructurado real
- [ ] Rate limiting en APIs
- [ ] Manejo de errores consistente

**Fase 40 — Deployment**

- [ ] Variables de entorno de producción
- [ ] Docker + Kamal configurado
- [ ] CI/CD pipeline
- [ ] Primer deploy real

---

#### Etapa 4 — Producto (Con Usuarios Reales)

**Fase 41+ — Time Entries**

- [ ] Tabla `time_entries`
- [ ] Registro de horas por proyecto/tarea
- [ ] Reportes de tiempo por cliente

**Fase 42+ — Documents**

- [ ] Tabla `documents`
- [ ] Storage real (R2/S3)
- [ ] Archivos por cliente y proyecto

**Fase 43+ — Billing (Diferenciador Chile)**

- [ ] Cotizaciones
- [ ] Facturas electrónicas DTE/SII
- [ ] Seguimiento de pagos

**Fase 44+ — Events Outbox**

- [ ] Tabla `events_outbox`
- [ ] Emails y notificaciones
- [ ] Webhooks

---

#### Regla de Oro para Cada Fase

> Cada fase debe terminar con:
>
> - ✅ `npm run typecheck` sin errores
> - ✅ `npm run build` exitoso
> - ✅ Flujo funcional end-to-end verificado
> - ✅ Commiteado en GitHub

---

## Deuda Técnica

**Resueltos:**
- ✅ `delete()` hard delete en `CustomersRepository`
- ✅ `workspace.repository.ts` con implementación real Drizzle
- ✅ `governance.repository.ts` con implementación real Drizzle
- ~~`as unknown as` en factory CRM~~ ✅
- ~~`as any` en activityLogger~~ ✅
- ~~`organizationId` ignorado en MockCustomersRepository~~ ✅

**Pendientes próxima sesión:**
- 🔴 DT-001: Mapping UI ↔ DB en IssueBody (workspace) — PENDIENTE, bloqueante para migración workspace a DB

---

## 4. Fase Hardening / Pre-Producción

**Prioridad:** Estabilización y optimización técnica una vez validado el dominio de producto.

- [ ] **Migraciones:** Pipelines de CI/CD para herramientas de migración (`db:migrate`).
- [ ] **Backup:** Estrategia de snapshots automáticos diarios en PostgreSQL.
- [ ] **Observabilidad:** Logs estructurados con sistemas de monitoreo.
- [ ] **Rate Limiting:** Protección contra abuso en APIs y autenticación.
- [ ] **Storage R2/S3:** Persistencia de archivos de clientes en la nube.

---

## 5. Fase de Producción y Escalamiento

- **Feature Flags:** Control de accesos según el plan del tenant.
- **Cuotas de Uso:** Límites de negocio por organización.
- **Background Jobs:** BullMQ para procesamiento asíncrono pesado.

---

## 6. Regla de Oro del Desarrollador

> **"La prioridad es usar la arquitectura validada para construir producto. Las optimizaciones y el hardening no deben preceder a la validación del dominio real."**

---

_Última actualización: 11 de Marzo 2026 - Fases 40-41: Auditorías Codex & Antigravity completadas. Repositorios workspace y governance con Drizzle real._
