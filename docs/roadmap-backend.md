# Roadmap Técnico: Evolución Backend SaaS

Este documento define la estrategia técnica y el camino de evolución para el backend de la plataforma, basado en una arquitectura de **Monolito Modular** multi-tenant.

## 1. Estado Actual del Sistema

El proyecto ha superado la fase de prototipado y cuenta con una base sólida para escalar.

**Stack Tecnológico:**

- **Framework:** Next.js 15.1+ (App Router) & React 19.
- **Lenguaje:** TypeScript 5.7+ (Strict Mode).
- **Estilos:** Tailwind CSS 4.
- **Auth:** Auth.js v5 (Beta).
- **ORM:** Drizzle ORM con Postgres.js.
- **Infraestructura:** Docker + Kamal (Ready for Deployment).

**Arquitectura Implementada:**

- **Multi-tenancy:** Aislamiento de datos mediante `organization_id` en el esquema.
- **Contexto Server-Side:** Resolución automática de Tenant y Usuario mediante `getCurrentOrganizationContext`.
- **Patrón Repository:** Capa de acceso a datos blindada para evitar fugas de lógica de persistencia.

---

## 2. Principios Arquitectónicos

1. **Isolation by Default:** Ninguna tabla de negocio existe sin relación directa a una `organization_id`.
2. **Repository Pattern:** Los `services` y `RSC` nunca invocan a la `db` directamente; siempre a través de un `repository`.
3. **Zod Contracts:** Validación estricta en la entrada (API/Actions) y salida (DTOs).
4. **Server-Side Truth:** La resolución de permisos y contexto ocurre exclusivamente en el servidor.

---

## 3. Fases de Evolución

### Fase 1: Integración de Datos Reales

- **Objetivo:** Sustituir gradualmente los mocks por queries Drizzle en los módulos existentes.
- **Módulos Críticos:** `ecommerce-dashboard` y `analytics-dashboard`.
- **Resultado:** Flujo completo `Page -> Service -> Repository -> DB`.

### Fase 2: Expansión del Dominio de Negocio

- **Entidades Proyectadas:** `clients`, `projects`, `tasks`, `documents`.
- **Auditoría:** Implementación de `audit_logs` automáticos para mutaciones críticas.
- **Soft Deletes:** Implementación de borrado lógico por seguridad de datos.

### Fase 3: Sistema de Roles y Permisos (RBAC)

- **Extensión de Memberships:** Pasar de roles fijos a un sistema de `permissions`.
- **Roles Base:** `owner`, `admin`, `member`, `viewer`.
- **Middleware de Acceso:** Validación de permisos a nivel de Repository.

### Fase 4: Background Jobs y Asincronía

- **Tecnología:** Introducción de Redis + BullMQ.
- **Casos de Uso:** Generación de reportes pesados, procesamiento de imágenes y envío masivo de notificaciones.

### Fase 5: Estrategia de Monetización (SaaS Features)

- **Feature Flags:** Control de acceso a módulos basado en el plan de la organización.
- **Limites:** Cuotas de uso (ej. "Máximo 10 proyectos en plan Basic").

---

## 4. Checklist de Producción (Back-to-Green)

- [ ] **Migraciones:** Pipelines de CI/CD para `db:migrate`.
- [ ] **Backup:** Estrategia de snapshots diarios en PostgreSQL.
- [ ] **Observabilidad:** Integración de `Pino` para logs estructurados.
- [ ] **Seguridad:** Implementación de `Rate Limiting` en rutas de autenticación.
- [ ] **Storage:** Migración a Cloudflare R2 o S3 para archivos estáticos de clientes.

---

## 5. Regla de Oro del Desarrollador

> **"Pages nunca hablan con la Base de Datos. Los Repositories son la única puerta de entrada y salida de información. El contexto organizacional vive en el servidor, nunca se confía en el cliente."**

---

_Última actualización: Marzo 2026_
