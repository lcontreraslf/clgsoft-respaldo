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

## 3. Fase Actual — MVP Productivo (Etapa 1)

> **Principio rector:** "Un software con 3 módulos completos y usuarios reales
> vale más que 8 módulos a medio terminar. Construir para el caso real,
> no para el caso imaginario."

### Etapa 1 — Construir Ahora

- [ ] Módulo `crm`: Clientes con RUT chileno, giro SII, contactos
- [ ] Módulo `workspace`: Proyectos asociados a clientes + Tareas (Kanban)
- [ ] Módulo `team`: Gestión liviana del equipo interno
- [ ] Módulo `governance`: Exponer UI (backend ya implementado)

### Etapa 2 — Cuando haya usuarios reales

- [ ] Módulo `billing`: Cotizaciones y Facturas DTE (diferenciador Chile)
- [ ] Módulo `marketing`: Solo si clientes lo demandan explícitamente
- [ ] Entidades: `time_entries`, `documents`, `events_outbox`

### Etapa 3 — Escala o Venta del Producto

- [ ] Módulo `talent-hr`: Evaluar vs Buk/Workbeat antes de construir
- [ ] Feature flags por plan de tenant
- [ ] Cuotas de uso por organización
- [ ] Background jobs (BullMQ)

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

_Última actualización: Marzo 2026 - Restauración de Dashboard y Estabilización de Navegación._
