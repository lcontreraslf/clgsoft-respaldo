# Notas de Migración y Estrategia de Datos

Este documento registra decisiones críticas sobre la evolución del esquema y la transición de datos.

## Estrategia de Migración (Shadow Migration)

1. **Fase Mock**: Los repositorios devuelven datos estáticos (situación actual).
2. **Fase Dual (NEXT_PUBLIC_USE_DB)**: Posibilidad de conmutar entre Mock y DB mediante variable de entorno.
3. **Fase Native**: Los repositorios usan exclusivamente Drizzle/Postgres.

## Próximos Cambios en el Esquema

### 1. Tabla `clients` (Prioridad Alta)

- Creación de tabla vinculada a `organizations`.
- Índices en `organization_id` y `email`.

### 2. Tabla `audit_logs`

- Implementación de JSONB para el campo `metadata` para flexibilidad post-mortem.

---

_Última actualización: Marzo 2026_
