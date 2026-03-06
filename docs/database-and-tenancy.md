# Configuración de Base de Datos y SaaS Multi-tenant

Esta carpeta contiene la infraestructura técnica para el acceso a datos y la gestión de inquilinos (multi-tenancy).

## 🗄️ Estructura de src/server/db

- `client.ts`: Cliente de conexión principal usando `postgres.js` y `drizzle-orm`.
- `schema/`: Definición de tablas y relaciones de la base de datos.
- `env.ts`: Validación de variables de entorno (DATABASE_URL) mediante Zod.
- `index.ts`: Punto de entrada que exporta el cliente y el esquema.

## 🏢 Multi-tenancy

El sistema está diseñado para ser multi-tenant desde su base.

- **Resolución de Contexto**: Se realiza íntegramente en `src/server/tenancy/index.ts`.
- **Helpers**:
    - `getCurrentOrganizationContext()`: Devuelve la organización y el rol del usuario actual.
    - `requireOrganizationContext()`: Asegura que el usuario tenga acceso a una organización o lanza error.

## 🛡️ Reglas de Acceso a Datos

1. **PROHIBIDO** importar `db` directamente en componentes de la UI o páginas de `src/app`.
2. Todo acceso a datos debe pasar por un **Repository** dentro de un módulo (`src/modules/*/repositories`).
3. Los repositories deben aceptar `organizationId` para garantizar el aislamiento de datos.
4. Para la convivencia con mocks, se utiliza un patrón de factoría (`getDomainRepository()`) que decide qué implementación usar según variables de entorno (`NEXT_PUBLIC_USE_DB`).

## 🚀 Comandos Útiles

- `npm run db:generate`: Genera archivos de migración tras cambiar el esquema.
- `npm run db:push`: Aplica cambios directamente a la base de datos (desarrollo).
- `npm run db:studio`: Abre una interfaz web para explorar los datos.
- `npx tsx src/server/db/seed.ts`: Puebla la base de datos con datos demo.

## 🔑 Variables de Entorno

```env
DATABASE_URL="postgres://user:password@localhost:5432/dbname"
NEXT_PUBLIC_USE_DB="false" # Cambiar a true para usar implementaciones de DB
```
