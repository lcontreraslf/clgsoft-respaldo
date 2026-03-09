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

---

## 2. Principios Arquitectónicos

1. **Isolation by Default:** Ninguna tabla de negocio existe sin relación directa a una `organization_id`.
2. **Repository Pattern:** Los `services` y `RSC` nunca invocan a la `db` directamente; siempre a través de un `repository`.
3. **Zod Contracts:** Validación estricta en la entrada (API/Actions) y salida (DTOs).
4. **Server-Side Truth:** La resolución de permisos y contexto ocurre exclusivamente en el servidor.

---

## 3. Fase Actual — Implementación de Dominio

El objetivo principal de esta fase es validar la arquitectura existente con datos reales de negocio, migrando gradualmente desde mocks hacia una persistencia real y construyendo los primeros flujos productivos.

### Migración de Módulos a DB

Migrar módulos existentes desde mocks a Postgres garantizando el patrón `Page -> Service -> Repository -> DB`.

- [ ] `modules/ecommerce-dashboard`
- [ ] `modules/analytics-dashboard`

### Primera Entidad de Negocio Real: `clients`

Implementar el módulo completo para la gestión de clientes como validación del sistema SaaS.

- [x] **Esquema:** Tabla `clients` con `id`, `organization_id`, `name`, `email`, `phone`, `notes` y timestamps. [x]
- [x] **Documentación:** Ver [Especificación de Clientes](file:///c:/clg-soft/docs/data-model/saas-b2b-core.md#clients) y [Diagrama ER](file:///c:/clg-soft/docs/data-model/erd.mmd). [x]
- [x] **Componentes:** Contratos Zod, Repositorio, Servicio y UI CRUD básico. [x]

### Primer Flujo Completo de Producto

Validación integral de todas las capas (`Auth -> Tenancy -> DB -> UI`):

1. Login de usuario.
2. Navegación al dashboard.
3. Creación de un cliente nuevo.
4. Listado y edición de clientes.

### Auditoría en Operaciones Reales

Validación del `activityLogger` registrando mutaciones reales:

- Registro de creación, actualización y eliminación de clientes.

---

## 4. Fase Siguiente — Expansión de Dominio (En Curso)

- **Módulos Implementados:** `Talent & HR`, `Marketing`, `Governance` (Fase funcional completada).
- **Nuevas Entidades:** `projects`, `tasks`, `documents`.
- **Soft Deletes:** Implementación de borrado lógico por seguridad de datos.
- **RBAC Extendido:** Sistema de permisos detallado dentro de las membresías.

---

## 5. Fase Hardening / Pre-Producción

**Prioridad:** Estabilización y optimización técnica una vez validado el dominio de producto.

- [ ] **Migraciones:** Pipelines de CI/CD para herramientas de migración (`db:migrate`).
- [ ] **Backup:** Estrategia de snapshots automáticos diarios en PostgreSQL.
- [ ] **Observabilidad:** Logs estructurados con sistemas de monitoreo.
- [ ] **Rate Limiting:** Protección contra abuso en APIs y autenticación.
- [ ] **Storage R2/S3:** Persistencia de archivos de clientes en la nube.

---

## 6. Fase de Producción y Escalamiento

- **Feature Flags:** Control de accesos según el plan del tenant.
- **Cuotas de Uso:** Límites de negocio por organización.
- **Background Jobs:** BullMQ para procesamiento asíncrono pesado.

---

## 7. Regla de Oro del Desarrollador

> **"La prioridad es usar la arquitectura validada para construir producto. Las optimizaciones y el hardening no deben preceder a la validación del dominio real."**

---

_Última actualización: Marzo 2026 - Enfoque: Hardening Codex & Antigravity IDE Completo & Product First_
