# Reporte de sync (2026-12-15, incremental)

## Docs actualizados
context, status, data-model, product, design, commercial (renombrados a `-2026-12-15`). `changelog` y `checkpoint` no se tocaron.

Cambio principal: `okroot-back` pasó a ser el monorepo (`api/`, `web/`, `ui/`, `page/`, `docs/`, `deploy/`) y suma las apps `catalog` y `commercial` (catálogo público, API interna para Lúmina OS), más el paquete `@okroot/ui`. `okroot-front` y `okroot-page` solo traen CI, dependencias y roadmap.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context, status | Back en la raíz, 8 apps, 16 modelos, 581 tests | `api/`, 10 apps, 30 modelos, 629 funciones `test_` (conteo estático) | Actualizado |
| context | Rutas `ops/*`, `apps/`, `config/` | `deploy/*`, `api/apps`, `api/config` | Nota agregada; las tablas históricas conservan la ruta antigua |
| design | Sistema de diseño solo en `okroot-front` | Paquete `@okroot/ui` en `ui/` | Sección agregada |
| commercial | Precio Pro pendiente | `seed_catalog` deja Pro en borrador sin precio | Nota agregada; el [PENDIENTE] sigue abierto, no se tocó ninguna [DECISIÓN] |

## Inconsistencias en los repos (solo reportar)
- `okroot-back/CLAUDE.md` sigue titulado "Root Backend" y cita el estándar de agentes `v0.16.1` (status #27).
- El precio Pro sigue distinto entre landing (COP), app (USD 4.99) y catálogo (sin precio); contradice la decisión D2, no corregido.
- Los hallazgos #1 a #26 de `status` no se re-verificaron en este sync incremental: quedan como estaban. Los de `page/` y `web/` podrían haber cambiado de ruta con el monorepo.

## Dudas para la usuaria
- ¿`okroot-front` y `okroot-page` se archivan tras el PR único de migración? Los docs deberían dejar de usarlos como fuente.
- ¿Las APIs internas (`INTERNAL_*_API_ENABLED`) ya están activadas en stg o prod y Lúmina OS las consume? No verificado.
- ¿Se publica `docs.okroot.co`? Pendiente según `docs/roadmap.md`.
- Los conteos de tests del front y la landing no se recalcularon; quedan "No verificado" donde aplica.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-15.md
