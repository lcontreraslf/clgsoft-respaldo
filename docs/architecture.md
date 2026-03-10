# Arquitectura de Monolito Modular — Documentación

Este documento describe los estándares y principios arquitectónicos del proyecto.

## 1. Estándares de Estructura de Directorios

### `src/app` (Capa de Presentación — Enrutamiento)

- **Rol**: Gestión pura de enrutamiento y diseño (layouts).
- **Regla**: **SIN Lógica de Negocio**. Solo obtención de datos a través de los servicios del módulo y paso de datos a los componentes de la interfaz de usuario (UI).
- **Flujo de Datos**: `page.tsx` -> `servicio del módulo`.

### `src/modules/<dominio>` (Capa de Dominio — Lógica de Negocio)

El núcleo de la aplicación, aislado por dominio.

- `ui/`: Componentes de interfaz de usuario específicos de este dominio.
- `services/`: Lógica de negocio, coordinación y orquestación.
- `repositories/`: Abstracción del acceso a datos. Encapsula la fuente (Mock/DB/API).
- `contracts/`: Esquemas Zod (Fuente única de verdad para las formas de los datos).
- `types.ts`: Definiciones de tipos públicas (normalmente inferidas de los contratos).

### `src/server` (Capa de Infraestructura — Aspectos Transversales)

Primitivas técnicas compartidas entre todos los módulos.

- `auth/`: Primitivas de autenticación.
- `db/`: Cliente y configuración de la base de datos.
- `tenancy/`: Lógica de aislamiento multi-tenant.
- `logging/`: Registro de eventos estructurado (logs).
- `storage/`: Gestión de archivos.

### `src/components` (Capa de UI Compartida)

Componentes de UI reutilizables (botones, entradas, tarjetas) que no están vinculados a un dominio de negocio específico.

---

## 2. Principios Clave

### Fuente Única de Verdad

- Utilizar **esquemas Zod** en `contracts/` para definir los modelos de datos.
- Inferir tipos mediante `z.infer` en `types.ts`. Evitar la redeclaración manual.

### Desacoplamiento de Fuentes de Datos

- Los servicios deben interactuar **ÚNICAMENTE** con los Repositorios.
- Los Repositorios encapsulan la fuente de datos (datos simulados hoy, Drizzle/Postgres mañana).

### Preparado para Multi-tenancy

- Todos los repositorios y servicios deben anticipar el uso de `organizationId`.
- Utilizar los ayudantes de `src/server/tenancy` para forzar el aislamiento organizacional.

### Gestión de Estado

- **Zustand**: Reservado estrictamente para el **Estado de la UI** (apertura/cierre de barra lateral, tema, etc.).
- **Datos del Servidor**: Utilizar Server Components o SWR/React Query para el estado de obtención de datos.

---

## 3. Modelo de Datos (Data Model)

La definición detallada de las entidades y relaciones se encuentra en la sección dedicada:

- [Especificación Core SaaS B2B](file:///c:/clg-soft/docs/data-model/saas-b2b-core.md)
- [Diagrama Entidad-Relación (Mermaid)](file:///c:/clg-soft/docs/data-model/erd.mmd)
- [Notas de Migración](file:///c:/clg-soft/docs/data-model/migrations-notes.md)

---

## 3. Patrones de Comunicación

```text
Página (Server Component)
  ──> Servicio del Módulo
      ──> Repositorio del Módulo (acepta orgContext)
          ──> Infraestructura Técnica (DB/Auth/Tenancy)
```

---

## 4. Módulos del Sistema — Estado y Prioridad

| Módulo       | Etapa | Estado             | Notas                       |
| ------------ | ----- | ------------------ | --------------------------- |
| `crm`        | 1     | 🔨 En construcción | RUT chileno, giro SII       |
| `workspace`  | 1     | 🔨 En construcción | Proyectos + Tareas Kanban   |
| `team`       | 1     | 📋 Planificado     | Equipo interno liviano      |
| `governance` | 1     | ✅ Backend listo   | Solo falta módulo en src/   |
| `billing`    | 2     | 📌 Roadmap         | DTE/SII diferenciador Chile |
| `marketing`  | 2     | ❄️ Congelado       | Solo si clientes lo piden   |
| `talent-hr`  | 3     | ❄️ Congelado       | Evaluar vs Buk/Workbeat     |

---

## 5. Estado de Implementación por Módulo

| Módulo       | Etapa | UI      | Service | Repository | DB  | Estado         |
| ------------ | ----- | ------- | ------- | ---------- | --- | -------------- |
| `crm`        | 1     | ✅ Mock | ✅      | ✅ Mock    | ❌  | 🔨 En progreso |
| `workspace`  | 1     | ✅ Mock | ❌      | ❌         | ❌  | 📋 Planificado |
| `governance` | 1     | ✅ Mock | ❌      | ❌         | ❌  | 📋 Planificado |
| `team`       | 1     | ❌      | ❌      | ❌         | ❌  | 📋 Planificado |
| `billing`    | 2     | ❌      | ❌      | ❌         | ❌  | ❄️ Congelado   |
| `marketing`  | 2     | ❌      | ❌      | ❌         | ❌  | ❄️ Congelado   |
| `talent-hr`  | 3     | ❌      | ❌      | ❌         | ❌  | ❄️ Congelado   |

### Leyenda

- ✅ — Implementado
- ✅ Mock — Implementado con datos de prueba
- ❌ — Pendiente
- 🔨 — En progreso
- 📋 — Planificado
- ❄️ — Congelado hasta validación
