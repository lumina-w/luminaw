# Reporte de sync 2027-01-01 (incremental)

## Docs
- status: actualizado (HEAD de okroot-back, hallazgo #1 de macros).
- commercial: actualizado (línea de macros del escáner).
- product: sin cambios (el único commit nuevo es un fix de `web/` que no altera funcionalidades).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | Macros no se muestran: front lee `calories` | `okroot-back/web` (`e12ec898`) ya lee `kcal`; el repo `okroot-front` separado (`daf3dd2`) sigue con `calories` | Marcado resuelto en el monorepo, abierto en okroot-front |
| commercial | Macros: "No comunicar" por contradicción | Corregido en código, sin verificar en app en vivo | Se mantiene no comunicar, marcado [PENDIENTE] |

## Inconsistencias en los repos
- `okroot-front` (repo separado) conserva el bug de `calories` y su README dice que los nombres de `ScanMacros` son supuestos; `okroot-back/web` ya lo corrigió.

## Dudas
- ¿`okroot-front` sigue vigente o el monorepo `okroot-back/web` lo reemplaza? Define si el hallazgo #1 se cierra.
- ¿Se puede comunicar la lectura de macros del escáner una vez verificada en la app en vivo?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2027-01-01.md
