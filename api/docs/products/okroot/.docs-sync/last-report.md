# Reporte de sincronización 2026-12-18 (incremental)

## Docs
- status: actualizado (hallazgo #1 de macros del escáner pasa a resuelto; commit okroot-back `e12ec898`).
- commercial: actualizado (línea de macros del escáner; sigue sin comunicarse).
- product: sin cambios (no menciona los nombres de claves de macros).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status, commercial | Front lee `calories`, macros no se muestran | `web/src/features/scanner` lee `kcal` | Marcado resuelto en código; visibilidad en vivo: No verificado |

## Inconsistencias en los repos
- El front ahora aparece en `okroot-back/web/`; la tabla de repos de status aún lista okroot-front por separado (No verificado si sigue vigente).

## Dudas
- ¿Se puede comunicar el escaneo de macros una vez verificado en la app en vivo?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-18.md
