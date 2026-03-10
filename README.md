# CLG Soft — Plataforma SaaS B2B

Plataforma de gestión para empresas de servicios en Chile.
Construida con Next.js 15, TypeScript 5, Drizzle ORM y Postgres.

## Stack Tecnológico

- **Framework:** Next.js 15 (App Router) + React 19
- **Lenguaje:** TypeScript 5 (Strict Mode)
- **Estilos:** Tailwind CSS 4
- **Auth:** Auth.js v5
- **ORM:** Drizzle ORM + Postgres
- **Infraestructura:** Docker + Kamal

## Módulos Activos (Etapa 1)

- `crm` — Gestión de clientes (RUT chileno, giro SII)
- `workspace` — Proyectos y tareas (Kanban)
- `team` — Equipo interno
- `governance` — Auditoría y roles

## Documentación

- [Arquitectura](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Reglas de Desarrollo](docs/reglas-de-desarrollo.md)
- [Modelo de Datos](docs/data-model/saas-b2b-core.md)
- [Módulos en Roadmap](docs/data-model/roadmap-modules.md)
- [Task Manifest](docs/task-manifest.md)
- [Estado de Desarrollo](docs/development-status.md)

## Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local

# 3. Crear tablas en DB
npm run db:push

# 4. Iniciar servidor de desarrollo
npm run dev
```
