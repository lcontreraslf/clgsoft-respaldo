# Estado de Desarrollo — CLG Soft

**Última actualización:** Fase 31  
**Estado general:** 🟡 En desarrollo estructural

## Próximo paso inmediato

**Fase 32 — Schema Drizzle para `clients`**

Prerequisito: Base de datos Postgres corriendo
(local o en la nube) con variables de entorno configuradas.

## Progreso por Etapa

### Etapa 1 — Conectar DB

Fase 32 — Schema clients ⬜ Pendiente
Fase 33 — Módulo CRM real ⬜ Pendiente
Fase 34 — Flujo end-to-end ⬜ Pendiente

### Etapa 2 — Expansión

Fase 35 ⬜ Pendiente — Projects  
Fase 36 — Tasks ⬜ Pendiente
Fase 37 — Governance real ⬜ Pendiente

### Etapa 3 — Producción

Fase 38 — Seguridad ⬜ Pendiente
Fase 39 — Observabilidad ⬜ Pendiente
Fase 40 — Deployment ⬜ Pendiente

### Etapa 4 — Producto

Fase 41+ — Time entries ⬜ Roadmap
Fase 42+ — Documents ⬜ Roadmap
Fase 43+ — Billing DTE ⬜ Roadmap
Fase 44+ — Outbox ⬜ Roadmap

## Fases Completadas

| Fase | Descripción                      | Commit  |
| ---- | -------------------------------- | ------- |
| 1-21 | Infraestructura base y hardening | —       |
| 27   | Acotamiento estratégico MVP      | —       |
| 28   | Normalización arquitectónica     | —       |
| 29   | Limpieza post-auditoría          | —       |
| 30   | Fixes post-auditoría v2          | —       |
| 31   | Eliminación referencias Ecme     | de9456f |

## Estado de Módulos

| Módulo     | UI      | Service | Repository | DB  |
| ---------- | ------- | ------- | ---------- | --- |
| crm        | ✅ Mock | ✅      | ✅ Mock    | ❌  |
| workspace  | ✅ Mock | ❌      | ❌         | ❌  |
| governance | ✅ Mock | ❌      | ❌         | ❌  |
| team       | ❌      | ❌      | ❌         | ❌  |

## Regla de Oro

> Cada fase debe terminar con:
>
> - ✅ npm run typecheck sin errores
> - ✅ npm run build exitoso
> - ✅ Flujo end-to-end verificado
> - ✅ Commiteado en GitHub
