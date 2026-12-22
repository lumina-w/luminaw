# Reporte de sync 2026-12-22 (incremental)

## Docs
- Actualizados: `status` (renombrado a 2026-12-22), `commercial` (renombrado a 2026-12-22).
- Sin cambios: `product` (la fila del escáner ya listaba macros; el cambio no altera funcionalidades ni rutas).

Único cambio fuente: okroot-back `e12ec898` (el front lee las macros del escaneo bajo `kcal`, `protein_g`, `carbs_g`, `fat_g`).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | Hallazgo #1: el front lee `calories` y descarta las macros | `scannerMapper.ts:15-19` lee `kcal` | Movido a resueltos |
| commercial | Macros del escáner con contradicción abierta, no comunicar | Contradicción resuelta en código | Actualizado; comunicarlas queda como [PENDIENTE] |

## Inconsistencias en los repos
- El commit también quitó de `api/docs/roadmap.md` y `web/docs/roadmap.md` el ítem de alinear claves; el README del front podría seguir diciendo que los nombres de `ScanMacros` son supuestos: No verificado.

## Dudas
- ¿Se pueden comunicar las macros como funcionalidad? Falta confirmarlo en la app en vivo.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-22.md
