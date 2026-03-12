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

## 3. Flujo de Desarrollo — Valor por Etapa

> **Principio rector:** Completar flujos verticales de negocio antes de optimizar infraestructura.
> Un flujo Cliente → Proyecto → Tarea funcionando con usuarios reales vale más que 10 módulos a medio conectar.

### Regla de Oro para Cada Fase
> Cada fase debe terminar con:
> - ✅ `npm run typecheck` sin errores
> - ✅ `npm run build` exitoso
> - ✅ Flujo funcional end-to-end verificado manualmente
> - ✅ Commiteado en GitHub

---

## ETAPA 1 — Base Consolidada ✅ COMPLETADA

- ✅ Arquitectura modular limpia (page → service → repository → db)
- ✅ Multi-tenancy con organizationId obligatorio en todas las capas
- ✅ Auth.js v5 + Drizzle ORM + Neon PostgreSQL operativos
- ✅ Módulo CRM completo con datos reales (clientes CRUD + audit log)
- ✅ Auditorías Codex Fase 40 + Antigravity Fase 41: codebase sin any, tipado estricto
- ✅ Repositorios workspace y governance con Drizzle real implementados
- ✅ Fase 35: project-list, tasks, project-details y createProject conectados a DB

---

## ETAPA 2 — Flujo Cliente → Proyecto → Tarea (En Curso)

### Fase 36 — Completar flujo Cliente ↔ Proyecto

**Objetivo:** Un usuario puede crear un proyecto asociado a un cliente y ver esa relación en ambas direcciones.

- [ ] Selector de cliente (`client_id`) en formulario de creación de proyecto
- [ ] En detalle de cliente CRM: sección con proyectos asociados al cliente
- [ ] En detalle de proyecto: mostrar cliente asociado y tareas del proyecto
- [ ] Migrar project-details para mostrar datos reales completos (nombre, estado, fechas, cliente)

### Fase 37 — Tasks CRUD real

**Objetivo:** Un usuario puede gestionar tareas dentro de un proyecto desde la UI con persistencia real.

- [ ] Crear tarea desde UI con project_id obligatorio y validación Zod
- [ ] Editar tarea (título, descripción, status, priority, dueDate)
- [ ] Eliminar tarea con soft delete (deletedAt)
- [ ] Cambio de status desde lista de tareas sin entrar al detalle
- [ ] Conectar tasks/[id] (issue detail) a DB real — resuelve DT-001 (mapping UI ↔ DB)

### Fase 38 — Kanban/Scrum Board con DB real

**Objetivo:** El scrum board refleja las tareas reales de la DB con persistencia de columnas.

- [ ] Extender schema tasks con columna board_column (varchar, texto libre para nombre de columna)
- [ ] Migrar scrum-board/page.tsx a datos reales usando workspaceService.getTasks(ctx)
- [ ] Crear mapper TaskContract[] → Columns agrupando por board_column
- [ ] Persistir cambios de columna (drag & drop) en DB via server action
- [ ] Resuelve DT-002 (Scrum Board con datos mock)

---

## ETAPA 3 — Trazabilidad y Governance

### Fase 39 — Audit Logs UI conectada a DB

**Objetivo:** Los administradores ven en tiempo real las acciones realizadas en su organización.

- [ ] Crear mapper AuditLog[] → UIAuditLog[] agrupando registros por día (createdAt)
- [ ] Conectar audit-logs/page.tsx a governanceService.getLogs(ctx) reemplazando getLogsMock
- [ ] Actualizar getLogs.tsx server action para usar DB real con paginación
- [ ] Validar que mutaciones de CRM y Projects aparecen correctamente en la UI
- [ ] Manejar estado vacío (organización sin logs aún)

### Fase 40 — Governance completo

**Objetivo:** Todas las mutaciones críticas del sistema quedan registradas automáticamente.

- [ ] Registrar automáticamente mutaciones de Tasks en audit_logs
- [ ] Compliance y Policies pages con contenido real o placeholder productivo
- [ ] Verificar cobertura de audit log en todos los módulos activos

---

## ETAPA 4 — Valor Diferencial Chile

### Fase 41 — Time Entries

**Objetivo:** Registro de horas trabajadas por proyecto y tarea — núcleo del valor SaaS.

- [ ] Tabla time_entries conectada a projects y tasks (schema ya definido en saas-b2b-core.md)
- [ ] UI para registrar horas: inicio, fin, duración, notas
- [ ] Reporte de tiempo por cliente y por proyecto
- [ ] Total de horas como métrica en project-details

### Fase 42 — Documents

**Objetivo:** Archivos adjuntos por cliente y proyecto con storage real.

- [ ] Tabla documents con storage_provider y storage_key
- [ ] Integración con Cloudflare R2 o AWS S3
- [ ] Upload de archivos desde detalle de cliente y proyecto
- [ ] Listado y descarga de documentos por entidad

### Fase 43 — Billing Chile

**Objetivo:** Cotizaciones y facturación electrónica compatible con SII Chile.

- [ ] Módulo de cotizaciones asociadas a clientes y proyectos
- [ ] Generación de facturas electrónicas DTE formato SII
- [ ] Seguimiento de estado de pagos
- [ ] Historial de facturación por cliente

---

## ETAPA 5 — Producción

### Fase 44 — Login real con Auth.js

**Objetivo:** Eliminar todos los bypasses de desarrollo y conectar sesiones reales.

- [ ] Remover bypass hardcodeado de autenticación
- [ ] Conectar Auth.js v5 a tabla users en DB
- [ ] Sesiones reales con JWT persistido
- [ ] Flujo completo: registro → login → sesión → logout

### Fase 45 — Hardening Pre-producción

**Objetivo:** Estabilización técnica antes del primer deploy real.

- [ ] Rate limiting en APIs y endpoints de autenticación
- [ ] CI/CD pipeline con db:migrate automático
- [ ] Backup automático diario PostgreSQL (Neon snapshots)
- [ ] Variables de entorno auditadas para producción
- [ ] Observabilidad: logs estructurados con sistema de monitoreo

### Fase 46 — Primer Deploy Real

**Objetivo:** Plataforma accesible para primeros usuarios reales.

- [ ] Docker + Kamal configurado para producción
- [ ] Dominio personalizado con SSL
- [ ] Smoke tests post-deploy
- [ ] Onboarding del primer tenant real

---

## Deuda Técnica

Consulta el [**Registro de Deuda Técnica**](file:///c:/clg-soft/docs/technical-debt.md) para el detalle completo.

**Pendientes:**
- 🔴 DT-001: Mapping UI ↔ DB en IssueBody (workspace) — bloqueante para Fase 37
- 🔴 DT-002: Scrum Board con datos mock — bloqueante para Fase 38. El scrum board usa Columns = Record<string, Ticket[]> con estructura rica (cover, attachments, comments por ticket) incompatible con el schema DB actual. Requiere extender tasks con board_column antes de migrar.

---

_Última actualización: 11 de Marzo 2026 - Fase 35 completada. Roadmap reordenado por flujo de valor Cliente → Proyecto → Tarea._
