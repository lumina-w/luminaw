# Reporte de sincronización 2026-12-15 (incremental)

Rango revisado: terracore-back `ac9157e..e756700`, terracore-front `413d810..65995d2`, terracore-page `0d20e4b..f72a3b3`. Casi todo el rango del back son commits `ci(ci): use engineering-standards` y de Renovate; lo relevante son 5 cambios de código (2026-12-09 a 2026-12-12).

## Docs actualizados (renombrados a `-2026-12-15`)

| Doc | Qué cambió |
|---|---|
| context | Monorepo (`backend/` es `api/`, front en `web/`, `ui/`, `page/`, `docs/`, `deploy/`), uv en lugar de `requirements/*.txt`, Node 24, tabla de repos, CI/CD (`cd.yml`, `release.yml`, `gate`, engineering-standards `@v3.1.5` en el back), API interna comercial, catálogo, precio acordado, borrado de cliente, almacén de eventos de Wompi, tareas de beat de `commercial`, línea corregida sobre `/internal/` |
| status | Sección "Integrado en `dev` del 2026-12-07 al 2026-12-14", conteos nuevos, pendientes del dueño del monorepo |
| data-model | `Tenant.updated_at`, `custom_price_cents`, `erased_at`; `Payment.currency` y `PROTECT`; `WompiEvent`; apps `commercial` y `catalog`; migraciones nuevas; rutas `api/` |
| product | Precio acordado de Enterprise, borrado de datos de un cliente, webhook de Wompi; nota de que el front es `web/` |
| design | Componentes genéricos ahora en `ui/` (`@terracore/ui`), specs y tokens movidos allí, conteos nuevos |
| rollback-main | Aviso del layout de monorepo y del nuevo `cd.yml`; migración `billing/0005` agregada a las que rompen al código viejo. No se reescribió paso a paso |
| commercial | Solo lo dependiente del código: evidencia del precio acordado en el `[PENDIENTE]` de Enterprise, exportación sin aprobación ya en `dev`, aclaración de que la API interna no es una API para clientes. Pie agregado |

Sin cambios: `brand` y `business-model` (protegidos), y `changelog` y `checkpoint` (los genera el workflow).

## Desincronizaciones encontradas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context | `backend/...`, `requirements/`, Node 20 (front) y Node 22 (page) | `api/...`, `api/pyproject.toml` + `api/uv.lock`, Node 24 | Corregido en las tablas de stack y repos; las notas fechadas de abajo conservan `backend/` y se aclaró con una nota al inicio |
| context | Deploy con `cd-staging.yml`, `cd-production.yml` y `deploy-on-dispatch.yml`; imagen `terracore-back` | `cd.yml` y las imágenes `terracore-api` y `terracore-web` | Corregido |
| context | "en `dev` todavía no hay rutas `/internal/` en `config/urls.py`" | `api/config/urls.py` monta `/internal/commercial/v1/` y `/internal/catalog/v1/` | Corregido |
| context | Workflows compartidos en `@v1.15.7` en los tres repos | Back en `@v3.1.5`; front y page en `@v1.15.8` | Corregido |
| design | Componentes en `src/components/ui/` (36) y `molecules/` (45) del front | Extraídos a `ui/src/atoms` (23) y `ui/src/molecules` (23); quedan 12 y 19 en `web/` | Nota de fuente agregada; las filas de la tabla de componentes conservan los nombres viejos y no se reescribieron |
| rollback-main | Pasos con `backend/`, `cd-production.yml`, `deploy-on-dispatch.yml`, checks `ci / ...` | Layout de monorepo en `dev` | Aviso al inicio y `[PENDIENTE]` de revisar paso a paso cuando el monorepo llegue a `stg` |
| commercial | Exportación sin aprobación "sin commit" en `feature/app-improvements` | Ya en `dev` (`self_approved_export`) | Corregido |

## Inconsistencias en los repos (solo reportar)

- `CLAUDE.md` del back dice que los workflows compartidos están fijados en `@v3.1.1`, pero los workflows de `dev` usan `@v3.1.5`.
- El roadmap del repo dice que el monorepo vive en la rama `chore/monorepo-prep` y se abre en un solo PR, pero `dev` ya contiene el layout nuevo. Estado de `stg` y `main`: No verificado.
- `api/docs/API.md` (sección API interna comercial) manda correr `docker compose -f docker-compose.yml -f docker-compose.os.yml`, pero esos archivos ya no existen con ese nombre: el layout nuevo tiene `compose.yml` y `compose.os.yml` en la raíz (`CLAUDE.md` del back).
- `terracore-front` sigue recibiendo commits en `dev` (último `65995d2`, 2026-12-15) aunque su código ya fue importado a `web/`; hay que decidir cuál es la fuente de verdad mientras no se archive.
- El front y la landing aún llevan su propia copia de planes, precios y preguntas, mientras el catálogo del back ya está servido (pendiente del roadmap del repo).
- Los tres repos viejos (`terracore-front`, `terracore-page`, `terracore-docs`) y el monorepo comparten historia: los conteos de commits por repo ya no son comparables entre syncs.

## Dudas para la usuaria

1. Precio de Enterprise: el código ahora cobra un precio acordado por cliente (`custom_price_cents`) o el de lista de COP $10.000.000. El `[PENDIENTE]` de `commercial` sigue abierto; no se tocó ningún precio ni el posicionamiento.
2. ¿El monorepo ya está en `stg` o `main`? Los docs asumen solo `dev` y marcan lo demás **No verificado**.
3. ¿Se archivan `terracore-front`, `terracore-page` y `terracore-docs`? Hoy `docs-sync.config.yml` sigue leyendo los tres repos; si se archivan, la configuración (fuera del alcance de este agente) tendría que apuntar al monorepo.
4. `rollback-main` necesita una revisión manual completa contra `deploy/DEPLOYMENT.md` cuando el monorepo llegue a `main`.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, data-model, product, design, rollback-main, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-15.md, api/docs/products/terracore/checkpoint-2026-12-15.md
