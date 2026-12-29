# Reporte de sincronización 2026-12-29 (incremental)

## Docs
- Actualizados: `status` (hallazgo #1 de macros pasa a resuelto), `commercial` (línea de macros del escáner).
- Sin cambios: `product`.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | #1: el front lee `calories`, el back guarda `kcal` | El mapper lee `kcal`, `protein_g`, `carbs_g`, `fat_g` (commit e12ec898) | Movido a resueltos |
| commercial | Macros no se muestran | Corregido en el código | Reescrito; sigue "No comunicar" con [PENDIENTE] hasta verificar en vivo |

## Inconsistencias en los repos
- Ninguna nueva. El commit quitó el pendiente de macros de los roadmaps del back y la app.

## Dudas
- ¿Se puede comunicar el análisis de macros una vez verificado en la app en vivo? Es decisión comercial.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-29.md
