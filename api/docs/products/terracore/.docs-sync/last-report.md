# Reporte de sincronización de docs de TerraCore (2026-12-26, incremental)

## Docs actualizados
Ninguno.

## Docs sin cambios
- context: sin cambios.
- status: sin cambios.

Motivo: el único cambio desde el último sync es el commit `c1aa4af6` de `terracore-back` (2026-12-16, `build(ui): install chromium before the manifests in the ui image`). Solo toca `ui/Dockerfile` (instala Chromium antes de los manifiestos en la imagen `ui`). Es un detalle de build interno que ni `context` ni `status` describen (no mencionan Chromium ni `ui/Dockerfile`), y no hay conteos, pendientes, ramas ni hallazgos que cambien.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| (ninguna) | | | |

## Inconsistencias en los repos
Ninguna detectada.

## Dudas para la usuaria
Ninguna.

*Sincronizado: 2026-12-26 | Commits revisados: terracore-back c1aa4af6*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-26.md
