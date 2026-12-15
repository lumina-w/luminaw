# Reporte del sync (2026-12-15, incremental)

## Docs actualizados
- `dev-agent` (2026-12-15): `agents` `v6.0.0` a `v6.1.2` (secret `AGENTS_APP_PRIVATE_KEY` y variable `AGENTS_APP_CLIENT_ID`, input `docs_path`, review de Claude sobre PRs de las Apps de agentes).
- `git-flow` (2026-12-15): sección "Estado al 2026-12-15" con las versiones de `engineering-standards` (`v1.15.8` y `v3.1.5`) y los releases de `agents`.
- `secrets-organizacion` (2026-12-15): fila nueva para `AGENTS_APP_PRIVATE_KEY` y `AGENTS_APP_CLIENT_ID`.

## Sin cambios
`context`, `status`, `product`, `design`, `commercial`: los cambios del periodo son bumps de `engineering-standards`, dependencias y roadmaps de cada repo; nada que los contradiga. No revisé en detalle el diff de terracore-back ni okroot-back (más de 2000 archivos, solo se leyeron los commits y los archivos de CI).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| git-flow | Callers en `v1.15.4`/`v1.15.5` | `v1.15.8` (6 repos) y `v3.1.5` (terracore-back, okroot-back) | Actualizado |
| dev-agent | Versión vigente `v5.0.5` | `agents` publicó hasta `v6.1.2`; los callers siguen en `@v5` | Documentado `v6`, sin cambiar la vigente |

## Inconsistencias en los repos (solo reporte)
- Los `claude.yml` de los 8 repos siguen en `agents@v5` aunque `v6.0.0` exige el secret y la variable de la App `luminaw-agents`.
- Los `claude.yml` aún usan `docs_repo` (`*-docs`); `agents` ya ofrece `docs_path` para monorepos de producto.
- okroot-back añadió "serve the product catalog and internal api for lumina os" (`07e0f7a5`); no se verificó contra `product` por estar fuera del alcance incremental.

## Dudas para la usuaria
- ¿Ya existen `AGENTS_APP_PRIVATE_KEY` y `AGENTS_APP_CLIENT_ID` en la organización? No verificado.
- ¿Cuándo se migran los callers a `agents@v6`?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, product, design, git-flow, secrets-organizacion, dev-agent, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-15.md, api/docs/lumina-w/checkpoint-2026-12-15.md
