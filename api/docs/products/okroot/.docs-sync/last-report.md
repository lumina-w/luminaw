# Reporte de sync 2026-12-21 (incremental)

## Docs
- Actualizados: `status`, `commercial`.
- Sin cambios: `product` (ya listaba macros en el escáner; el cambio no altera funcionalidades ni rutas).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | Front lee `calories`, macros no se muestran | `okroot-back/web` lee `kcal` desde `e12ec898`; `okroot-front` independiente sigue con `calories` | Hallazgo marcado resuelto en el monorepo y abierto en `okroot-front` |
| commercial | Macros: contradicción abierta, no comunicar | Corregida en `okroot-back/web` | Nota actualizada; comunicar sigue como [PENDIENTE] |

## Inconsistencias en los repos
- `okroot-front` (repo separado) conserva el bug de `calories` que el `web/` del monorepo ya corrigió.

## Dudas
- ¿`okroot-front` sigue vigente o se archiva por el monorepo? Define si el hallazgo #1 se cierra.
- ¿Se autoriza comunicar las macros del escáner?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-21.md
