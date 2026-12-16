# Reporte del sync de docs (incremental, 2026-12-15)

## Docs actualizados
- `status`: renombrado a `status-2026-12-15.md`; sección nueva con los cambios de terracore-back y okroot-back.
- `git-flow`: nota sobre el renombre de terracore-back y los hooks `engineering-standards` v4.0.1; pie con los SHA nuevos.

## Sin cambios
`context`, `product`, `design`, `dev-agent`, `commercial`: los cambios del rango no los afectan.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | Pestaña Alertas y `?expired=true` contaban animales con salida | `5fca9f29` los excluye en vencidas y por vencer | Marcado parcialmente resuelto; Alertas y Panel: no verificado |

## Inconsistencias en los repos
- terracore-back es ahora el monorepo `lumina-w/terracore`, pero el config del sync sigue listando terracore-front y terracore-page como fuentes separadas (el commit dice que están archivados).
- El commit de hooks dice que los workflows compartidos siguen en `v3.1.1`; `git-flow` anota `v3.1.5` para terracore-back. No verificado cuál es el actual.

## Dudas
- Actualizar `docs-sync.config.yml` (fuera de mi alcance) para el nuevo nombre y los repos archivados?

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, product, design, git-flow, dev-agent, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-15.md
