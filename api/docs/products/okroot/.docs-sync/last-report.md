# Reporte de sincronización 2026-12-17 (incremental)

## Docs
- status: actualizado (hallazgo #1 y pie).
- commercial: actualizado (línea de macros del escáner y pie).
- product: sin cambios (la fila del escáner ya menciona macros sin contradicción).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | Front lee `calories`, macros no se muestran | `okroot-back/web` ya lee `kcal` (e12ec898); `okroot-front` aún lee `calories` | Marcado resuelto en `web/`, abierto en `okroot-front` |
| commercial | Macros no se muestran, no comunicar | Igual que arriba | Matizado, [PENDIENTE] |

## Inconsistencias en los repos
- `okroot-front` conserva `calories` en tipos y tests mientras `okroot-back/web` usa `kcal`.

## Dudas
- ¿Cuál front (`okroot-front` o `okroot-back/web`) está en producción? Define si el fallo de macros sigue visible.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-17.md
