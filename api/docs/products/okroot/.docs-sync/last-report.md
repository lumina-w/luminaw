# Reporte de sincronización 2026-12-23 (incremental)

## Docs
- status: actualizado (renombrado a `status-2026-12-23.md`). Hallazgo #1 (macros del escáner, `kcal` vs `calories`) pasa a resuelto: el mapper del front ya lee `kcal` (`e12ec898`).
- commercial: actualizado (`commercial-2026-12-23.md`). La línea de macros del escáner ya no cita la contradicción; sigue "No comunicar" hasta verificar en vivo.
- product: sin cambios (ya listaba macros en el escáner; el commit no cambia funcionalidades).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status, commercial | Front lee `calories`, macros no se muestran | Front lee `kcal` | Actualizado |

## Inconsistencias en los repos
- Ninguna nueva. El README del front mencionado en el hallazgo #1 (nombres de `ScanMacros` supuestos) no se pudo comprobar en el origen; el comentario del tipo ya no dice que sean supuestos.

## Dudas
- ¿Se confirma en la app en vivo que las macros ya se muestran, para poder comunicarlo?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-23.md
