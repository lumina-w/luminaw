# Reporte de sincronización: 2026-12-23 (incremental)

## Docs
| Doc | Resultado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

Cambio revisado: `terracore-back` c1aa4af6 (2026-12-16), `build(ui)`: `ui/Dockerfile` instala Chromium (Playwright 1.66.0) en la etapa `deps`, antes de copiar los manifiestos, y la etapa `dev` solo lo verifica. Es una optimización de caché de build y no afecta a ningún dato de context ni de status.

## Desincronizaciones
Ninguna.

## Inconsistencias en los repos
Ninguna encontrada. Nota: la versión de `PLAYWRIGHT_VERSION` en el Dockerfile debe coincidir con `@playwright/test` en `pnpm-lock.yaml` (lo indica el propio comentario; no verificado).

## Dudas para la usuaria
Ninguna.

*Sincronizado: 2026-12-23 | Commits revisados: terracore-back e373393*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-23.md
