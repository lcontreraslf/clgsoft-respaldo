# Registro de Deuda Técnica — CLG Soft

Este documento centraliza los hallazgos de deuda técnica identificados durante las fases de desarrollo y refactorización.

## Deuda Técnica Registrada

### DT-001 — Mapping UI ↔ DB en IssueBody (workspace)
- **Archivo:** [IssueBody.tsx](file:///c:/clg-soft/src/modules/workspace/ui/projects/tasks/[id]/_components/IssueBody.tsx)
- **Detectado:** Fase 41.6 — Marzo 2026
- **Descripción:** Los tipos de unión `IssueStatus`/`IssuePriority` usan literales UI ('Pending', 'In progress', 'Completed') que no coinciden con los valores del schema DB ('todo', 'doing', 'done'). Actualmente sin impacto porque el módulo workspace usa mocks.
- **Acción requerida:** Cuando workspace migre a Drizzle, crear mapper explícito DB → UI en `workspace.service.ts` antes de pasar datos al componente.
- **Bloqueante para:** Fase de migración de workspace a DB real.
