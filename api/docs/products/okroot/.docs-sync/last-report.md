# Reporte de sync 2026-12-31 (incremental)

## Docs
- status: actualizado (`status-2026-12-31.md`). Hallazgo #1 (macros `kcal`) movido a resueltos; HEAD de okroot-back 9e6241d.
- commercial: actualizado (`commercial-2026-12-31.md`). Línea de macros del escáner ya no cita la contradicción; queda [PENDIENTE] verificar en la app en vivo.
- product: sin cambios (el único cambio de código fue una corrección del mapper, sin funcionalidad nueva).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status, commercial | Front lee `calories`, macros no se muestran | `scannerMapper.ts` lee `kcal` (`e12ec898`) | Marcado resuelto |

## Inconsistencias en los repos
- No verificado si el README del front aún dice que los nombres de `ScanMacros` son supuestos.

## Dudas
- ¿Se puede comunicar el escáner con macros una vez confirmado en la app desplegada?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-31.md
