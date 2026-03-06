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
