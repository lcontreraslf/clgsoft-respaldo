# Reglas de Desarrollo del Proyecto (AI & Staff Engineer)

## 1. Idioma y Comunicación

- **Regla de Oro**: TODAS las respuestas, explicaciones y comunicaciones del asistente de IA deben ser en **español**.
- Los comentarios en el código y los nombres de variables/funciones deben seguir siendo en **inglés** (estándar técnico).

## 2. Arquitectura de Monolito Modular

- Se debe respetar estrictamente el flujo de datos: `UI -> Services -> Repositories -> DB`.
- **Prohibido**: Acceder a la base de datos o mocks directamente desde los componentes de la interfaz o páginas (`app/`).
- Cada dominio debe estar aislado en `src/modules/<domain-name>`.

### Estructura de un Módulo:

- `ui/`: Componentes visuales específicos.
- `services/`: Lógica de negocio y orquestación.
- `repositories/`: Capa de acceso a datos (abstrae si es DB, Mock o API).
- `contracts/`: Esquemas de Zod (Fuente de verdad).
- `types.ts`: Tipos públicos inferidos de Zod.

## 3. Infraestructura y Servidor (`src/server`)

- Las preocupaciones transversales (Auth, DB, Logging, Tenancy) residen en `src/server`.
- No dispersar lógica de infraestructura fuera de este directorio.

## 4. Multi-tenancy y Seguridad

- **Validación Estricta**: Usar Zod para validar cada entrada antes de procesarla.
- **Contexto de Organización**: Nunca usar valores predeterminados para `organizationId`. Si falta el contexto, la operación debe fallar/bloquearse.
- Los repositorios deben aceptar y filtrar por `organizationId`.

## 5. Estándares Técnicos

- Next.js 15+ App Router, React 19, TypeScript 5 (Strict).
- Tailwind CSS 4 para estilos.
- Auth.js v5 para autenticación.
- Uso de `z.infer` para evitar redundancia de tipos.

## 6. Principio de Acotamiento del MVP

- **Construir**: Solo módulos Etapa 1 (`crm`, `workspace`, `team`, `governance`)
- **Congelado**: Etapa 2 y 3 sin código activo hasta validación real
- **Permitido**: Documentar y diseñar schema en `docs/`
- **Prohibido**: Implementar `talent-hr` o `marketing` sin demanda validada
- `modules/_roadmap/` es solo documentación de intención, nunca código activo

---

## 7. Calidad de Código — Reglas Permanentes para Todo Código Nuevo o Modificado

Estas reglas aplican sin excepción a CUALQUIER archivo creado o modificado, independientemente de la tarea:

- PROHIBIDO `any` explícito o implícito — usar tipos derivados de `z.infer` o `$inferSelect`
- PROHIBIDO `as any`, `as unknown as` o doble cast — usar narrowing estructural o mapper tipado explícito
- Todo parámetro `unknown` debe validarse con `schema.parse()` de Zod antes de usarse — nunca castear
- `console.log`, `console.warn`, `console.error` prohibidos en producción — usar logger estructurado de `src/server/logging/`
- `organizationId` siempre desde `requireOrganizationContext()` — nunca hardcodeado ni con fallback string
- Schemas Zod SIEMPRE en `contracts/` del módulo correspondiente — nunca embebidos en components, pages ni actions
- Tipos de retorno explícitos obligatorios en todas las funciones `async` de server actions, services y repositories
- Imports sin usar prohibidos — cada import debe referenciarse en el cuerpo del archivo
- Soft delete obligatorio en entidades con columna `deleted_at` — nunca `db.delete()` en estas tablas
- `isNull(deletedAt)` obligatorio en todas las queries de lectura sobre tablas con soft delete
