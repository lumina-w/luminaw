# Reporte de sync 2026-12-28 (incremental)

## Docs
- Actualizados: `status`, `commercial` (renombrados a 2026-12-28).
- Sin cambios: `product` (el cambio no altera funcionalidades ni rutas).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | Front lee `calories`, macros no se muestran | `okroot-back/web` (e12ec898) ya lee `kcal`; `okroot-front` (daf3dd2) sigue leyendo `calories` | Hallazgo reescrito como resuelto en `web/`, abierto en `okroot-front` |
| commercial | Front espera `calories`, no comunicar | Igual que arriba | Línea ajustada, sigue "no comunicar", marcada [PENDIENTE] |

## Inconsistencias en los repos
- `okroot-back/web` y `okroot-front` tienen copias divergentes del escáner (solo `web/` tiene el fix).

## Dudas
- ¿Cuál es la app desplegada hoy, `okroot-back/web` o `okroot-front`? No verificado.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-28.md
