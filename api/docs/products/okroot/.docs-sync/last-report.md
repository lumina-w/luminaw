# Reporte del sync de docs: OKroot

Fecha: 2026-12-13 | Modo: full | Commits: okroot-back 27fb822, okroot-front daf3dd2, okroot-page 59a7255

## Cambio principal

`okroot-back` ahora es el monorepo `lumina-w/okroot` (PR #228 mergeado en `dev`): `api/`, `web/` (antes okroot-front), `ui/` (`@okroot/ui`, nuevo), `page/` (antes okroot-page), `docs/` (antes okroot-docs) y `deploy/`. Modelos, endpoints, rutas de la app y contenido de la landing no cambian. Cambian rutas de archivos, CI/CD, imágenes (`okroot-api`, `okroot-web`) y el sistema de diseño.

## Docs

| Doc | Estado |
|---|---|
| context | Actualizado (renombrado a 2026-12-13): repos del monorepo, deploy desde `deploy/`, `cd.yml` único, CI por componente con `gate`, releases por componente |
| status | Actualizado: tabla de migración y pendientes, conteos (583 tests api, 62 archivos de test en web, 4 en ui), hallazgos nuevos #27 a #30, #14 resuelto, #21 y #24 parciales |
| data-model | Actualizado: solo rutas (`api/apps`, `web/src`, `page/`); modelos, migraciones, Dexie y `leads.sql` sin cambios |
| product | Actualizado: rutas, contrato OpenAPI con JWT, Mercado no restringido a Pro en el código, extras de Pro de la landing, sitio `docs/` sin publicar |
| design | Actualizado: tokens y componentes en `@okroot/ui` con nombres semánticos nuevos, Storybook y auditoría a11y; landing sin cambios |
| commercial | Actualizado (acotado): dos [PENDIENTE] sobre qué incluye Pro, URL `docs.okroot.co` no publicada, re-enlace de Vercel, rutas de código |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context | Tres repos separados; imágenes `okroot-back` y `okroot-front`; `cd-production.yml` y `deploy-on-dispatch.yml`; `ops/` | Monorepo; `okroot-api` y `okroot-web`; un `cd.yml`; `deploy/` | Reescrito |
| design | Tokens `primary`, `cream`, `ink`, `ok`, `caution` en `globals.css`; componentes en `web/src/shared/ui` | Roles `action`, `canvas`, `fg`, `success`, `warning` en `ui/src/tokens/tokens.json`; 4 componentes quedan en web | Reescrito |
| status | Tests front 64 archivos / 313; api 581 | web 62 / unas 306, ui 4 / unas 10; api 583 | Actualizado |
| product | "Mercado (Pro)" | Ni el api ni `/market` exigen Pro; solo la nav | Anotado, `status` #27 |

## Inconsistencias en los repos (solo reportar)

- Mercado sin control de Pro en api ni ruta (`status` #27).
- La landing vende "Recetas verificadas" y "Funciona sin conexión" como extras de Pro; en el código están en el plan gratis (`status` #28).
- `api/docs/roadmap.md` dice que la migración sigue en una rama sin PR; `README.md` y `CLAUDE.md` dicen Django 5.1 + DRF 3.15 (real 5.2.20 y 3.18.2) y el badge apunta a `okroot-front` (`status` #29).
- `web/docs/DESIGN-SYSTEM.md` §8 conserva rutas y radios anteriores a `@okroot/ui` (`status` #21).
- Siguen abiertos #1 (macros `kcal` vs `calories`), #2 (precio Pro), #9, #10, #12, #13, #15 a #17, #19, #20, #22 a #26.
- Protegido `decisions`: cita rutas `okroot-front/...` y `okroot-back/apps/...` que ahora están en `web/` y `api/apps/`, y en D2 da como pendientes de PR ramas de alineación del límite Free que ya están en el código. No editado.
- Protegido `brand`: sin contradicciones nuevas con el código. No editado.

## Dudas para la usuaria

1. `docs-sync.config.yml` sigue leyendo `okroot-front` y `okroot-page`, que ya no son la fuente (solo reciben bumps de Renovate). ¿Se quitan de `sources` y se deja solo el monorepo? ¿Se renombra `okroot-back` a `okroot`?
2. ¿Mercado debe ser solo Pro? Hoy el código no lo exige.
3. ¿Los extras de Pro de la landing ("Recetas verificadas", "Funciona sin conexión") se mantienen, aunque en el código no dependen de Pro?

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-13.md
