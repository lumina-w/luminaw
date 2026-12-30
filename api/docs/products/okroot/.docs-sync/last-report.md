# Reporte de sync 2026-12-30 (incremental)

## Docs
- status: actualizado (`status-2026-12-30.md`): HEAD de okroot-back 9e6241d y hallazgo #1 (macros del escaneo) pasado a resuelto.
- commercial: actualizado (`commercial-2026-12-30.md`): la línea de macros del escáner ya no dice que no se muestran.
- product: sin cambios (el fix no altera funcionalidades documentadas).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status, commercial | Macros: back guarda `kcal`, front lee `calories` | `web/` de okroot-back lee `kcal` (`e12ec898`) | Actualizado |

## Inconsistencias en los repos
- Nada nuevo. `api/docs/roadmap.md` y `web/docs/roadmap.md` quitaron el pendiente de macros, en línea con el fix.

## Dudas
- ¿El `okroot-front` independiente sigue vivo? Este sync solo cambió `web/` en okroot-back; el estado de okroot-front: No verificado.
- ¿Se puede comunicar el macros del escáner? Queda [PENDIENTE] hasta verificarlo en la app en vivo.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-30.md
