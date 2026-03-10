# Estado de Desarrollo — CLG Soft

**Última actualización:** Fase 32 (Limpieza y Bypasses)  
**Estado general:** 🟡 En desarrollo estructural (Bypasses activos en Local)

## Próximo paso inmediato

**Fase 32 (Continuación) — Conexión Cloud e Implementación `clients`**

Prerequisito: Configurar `DATABASE_URL` cloud en `.env.local`.
_(Nota: Actualmente el sistema usa un bypass de sesión/tenancy en modo desarrollo para permitir pruebas sin DB)._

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

| Fase | Descripción                     | Commit |
| ---- | ------------------------------- | ------ |
| 1-31 | Infraestructura base y branding | —      |
| 32   | Limpieza, Archivados y Bypasses | Actual |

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
