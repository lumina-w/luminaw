# Reporte de sync 2026-12-19 (incremental)

## Docs
- status: actualizado (hallazgo #1 pasa a resuelto).
- commercial: actualizado (línea de macros del escáner).
- product: sin cambios (no se contradice).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 / commercial | El front lee `calories` y los macros no se muestran | `scannerMapper.ts` lee `kcal` (`e12ec898`) | Marcado resuelto en código; commercial queda [PENDIENTE] hasta verlo en la app en vivo |

## Inconsistencias en los repos
- Ninguna nueva.

## Dudas
- ¿Se confirmó en la app desplegada que los macros ya se muestran? No verificado.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-19.md
