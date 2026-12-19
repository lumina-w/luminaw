# Reporte de sincronización TerraCore (2026-12-19, incremental)

## Docs

| Doc | Estado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

Motivo: el único cambio desde el último sync es `terracore-back` c1aa4af6 (2026-12-16), `build(ui)`: en `ui/Dockerfile` Chromium y sus paquetes de sistema se instalan en la etapa `deps` antes de copiar los manifiestos, fijados a Playwright 1.66.0 (`PLAYWRIGHT_VERSION`). La etapa `dev` solo verifica que el navegador coincida. Es una optimización de build local, sin efecto en el stack, las pruebas ni los pendientes que describen `context` y `status`. No se renombró ningún archivo.

## Desincronizaciones

Ninguna detectada.

## Inconsistencias en los repos

Ninguna nueva. Nota menor: `PLAYWRIGHT_VERSION` en `ui/Dockerfile` debe mantenerse igual a `@playwright/test` del lockfile (lo dice el propio Dockerfile). No verificado contra `pnpm-lock.yaml`.

## Dudas para la usuaria

Ninguna.

*Sincronizado: 2026-12-19 | Commits revisados: terracore-back e373393*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-19.md
