# Reporte de sync 2026-12-24 (incremental)

## Docs
- status: actualizado (hallazgo #1 movido a "Resueltos según el código").
- commercial: actualizado (nota de macros del escáner; sigue sin comunicarse hasta verificarlo en vivo).
- product: sin cambios (el fix no altera funcionalidades, rutas ni planes).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | El front lee `calories` y los macros no se muestran | `web/src/features/scanner/mappers/scannerMapper.ts` lee `kcal` (`e12ec898`) | Marcado como resuelto |
| commercial | Macros no se muestran, no comunicar | Fix en `dev` | Nota ajustada, [PENDIENTE] de verificación en vivo |

## Inconsistencias en los repos
- Ninguna nueva. Los roadmaps (`api/docs/roadmap.md`, `web/docs/roadmap.md`) ya quitaron el ítem.

## Dudas
- Los docs aún citan `okroot-front` y rutas `src/...`; el repo fuente tiene ahora el front en `web/`. No verificado si se debe actualizar la nomenclatura.
- Los commits revisados de okroot-front y okroot-page en el pie no se re-verificaron en este incremental (no hubo cambios en esos repos).

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-24.md
