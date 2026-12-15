# Reporte del sync de docs de TerraCore

Fecha: 2026-12-13 | Modo: full | Repos: terracore-back `394284c`, terracore-front `8140a92`, terracore-page `f72a3b3` (desde `ac9157e`, `413d810`, `0d20e4b`)

Cambio dominante del rango: `terracore-back` pasó a ser el monorepo de TerraCore (#438, 2026-12-12): `backend/` es `api/` (uv), y entraron `web/` (de terracore-front `27fff86`), `page/` (de terracore-page `f72a3b3`), `docs/` (de terracore-docs `4042cf8`), `ui/` (`@terracore/ui`) y `deploy/`. Además, #427 suma la API comercial interna para Lúmina OS, el catálogo de producto, los precios acordados de Enterprise, el registro de eventos de Wompi, el borrado de datos del cliente y el MRR. Front y page solo recibieron cambios de dependencias, CI y roadmap.

## Docs

| Doc | Estado |
|---|---|
| context | Actualizado (`context-2026-12-13.md`) |
| status | Actualizado (`status-2026-12-13.md`) |
| data-model | Actualizado (`data-model-2026-12-13.md`) |
| product | Actualizado (`product-2026-12-13.md`) |
| design | Actualizado (`design-2026-12-13.md`) |
| rollback-main | Actualizado (`rollback-main-2026-12-13.md`) |
| commercial | Actualizado, solo hechos de código (`commercial-2026-12-13.md`) |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context, status, data-model, product, design | Rutas `backend/...` y `src/...` de terracore-front | `api/...` y `web/src/...` en el monorepo | Nota en el encabezado y rutas corregidas donde se tocó el texto |
| context | Dependencias en `requirements/*.txt`; front con npm y Node 20; landing con Node 22 | `api/pyproject.toml` + `api/uv.lock`; workspace pnpm 11 + Turborepo con Node 24 | Corregido |
| context | En `dev` no hay rutas `/internal/` | `/internal/commercial/v1/` y `/internal/catalog/v1/` montadas en `config/urls.py` | Corregido; nuevas viñetas de arquitectura y filas de módulos |
| context | Beat con 4 tareas diarias | Se suman `commercial.tasks.snapshot_daily_activity` (00:30) y `prune_commercial_data` (05:00) | Agregado |
| context, rollback-main | `cd-staging.yml` / `cd-production.yml`, `deploy-on-dispatch.yml`, imágenes `terracore-back` / `terracore-front`, `terracore-deploy` con 3 argumentos | `cd.yml` despliega `terracore-api` y `terracore-web` por digest; `terracore-deploy <stg\|prod> <sha> <api> <web>`; dispatch eliminado | Reescrito |
| context, status | Workflows en `engineering-standards@v1.15.7` | Back `@v3.1.3`; front y page `@v1.15.8`; CI del back con `gate` | Corregido |
| status | Conteos del 2026-12-06 | 176 migraciones, 154 archivos de test con 2624 funciones; nueva sección del 2026-12-07 al 2026-12-13 | Recalculado |
| data-model | Sin `Tenant.custom_price_cents`, `erased_at`, `Payment.currency`, `WompiEvent`, apps `commercial` y `catalog` | Migraciones `core/0016`, `0017`, `billing/0005`, `0006`, `commercial/0001`, `catalog/0001` | Agregado |
| design | Tokens y specs en terracore-front; componentes en `src/components/ui` y `molecules` | Movidos a `ui/` (`@terracore/ui`), sin cambios de contenido; `web` importa `@terracore/ui/theme.css` | Corregido |
| product | Ubicaciones y Web Push fuera de `dev`; refresh en almacenamiento local; avisos de prueba solo al que se registró; correo de leads por Vercel | En `dev`; cookie `tc_refresh`; a todo usuario activo del tenant en prueba; formulario borrado (page `6be9c22`) | Corregido |
| commercial | Lista de espera de Profesional por el formulario `#demo` | La landing abre un formulario de Google; `#demo` no existe | `[PENDIENTE]` |
| commercial | Claims: "anular un lote" requiere conexión; costos fijos y variables en 0; pérdidas solo en Enterprise | Se encola sin conexión (#295); se calculan (`848091f`); pérdidas desde Profesional | `[PENDIENTE]` en cada claim, sin reescribirlo |

## Inconsistencias en los repos (solo reportar)

- `terracore-front` (`cd-production.yml`) sigue enviando `front-image-updated` a terracore-back, que ya no tiene `deploy-on-dispatch.yml`. Además siguió recibiendo commits de dependencias después del `27fff86` importado, así que se separa de `web/`.
- El `CLAUDE.md` raíz del back dice que los workflows están en `engineering-standards@v3.1.1`, pero usan `@v3.1.3`. También dice "Backend en producción: https://terracoreapp.co", mientras el nginx de producción sirve `app.terracoreapp.co`.
- La sección "Deploy updates" de `deploy/DEPLOYMENT.md` todavía muestra `terracore-deploy` con 3 argumentos y un filtro `changes` solo sobre `api/` y `deploy/`.
- El roadmap del back dice que el monorepo iría en un PR abierto al terminar todas las fases, pero ya está en `dev` (#438).
- `CommercialEvent` se describe como "append-only", pero, a diferencia de `AuditEvent`, su modelo no bloquea `update()` ni `delete()`.
- Con `Payment.tenant` en `PROTECT`, borrar desde el admin un tenant con pagos falla; el único camino es la acción de borrado de datos.
- El catálogo público (`/api/v1/public/*`) no lo lee nadie todavía: web, page y docs conservan su propia copia de planes y precios. Nada en el código obliga a que los precios del catálogo coincidan con `PLAN_AMOUNTS_CENTS`, solo `seed_catalog`.
- CodeQL del monorepo analiza solo `python`, y el Lighthouse de la landing no se pasó al monorepo.

## Dudas para la usuaria

- ¿`stg` y producción ya corren con el layout del monorepo? ¿Ya cambiaste los checks requeridos a `gate`, reinstalaste `terracore-deploy` en el VPS y apuntaste los proyectos de Vercel a `page` / `docs`? Mientras no se sepa, `rollback-main` describe el procedimiento nuevo y avisa que el anterior queda en el historial de git.
- Cuando se archiven `terracore-front` y `terracore-page`, ¿se quitan de `sources` en `docs-sync.config.yml`? Todo el código ya está en terracore-back.
- Lista de espera de Profesional: ¿la formulación canónica pasa a nombrar el formulario de Google en lugar de `#demo`?
- Los tres claims marcados `[PENDIENTE]` en `commercial` (anular un lote sin conexión, costos fijos y variables, pérdidas desde Profesional) esperan tu decisión.

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, rollback-main, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-13.md, api/docs/products/terracore/checkpoint-2026-12-13.md
