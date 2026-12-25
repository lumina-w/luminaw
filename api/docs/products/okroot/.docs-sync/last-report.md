# Reporte de sync 2026-12-25 (incremental)

## Docs
- status: actualizado (hallazgo #1 pasa a resuelto).
- commercial: actualizado (línea de macros del escáner).
- product: sin cambios.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 / commercial | El front lee `calories` y no muestra macros | `scannerMapper.ts` lee `kcal` (`e12ec898`) | Marcado resuelto; commercial pasa a [PENDIENTE] |

## Inconsistencias en los repos (solo reportar)
- `web/docs/AUDIT-2026-05-24.md` aún dice que las claves de `ScanMacros` son supuestas (`calories`).

## Dudas
- ¿Se comunican las macros del escáner como claim? Decisión comercial.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-25.md
