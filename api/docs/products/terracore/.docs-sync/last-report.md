# Reporte de sincronización (incremental) 2026-12-18

## Docs actualizados
Ninguno.

## Docs sin cambios
- context: sin cambios. Se revisó el diff de `terracore-back` (`01f7882..e373393`): un solo commit (`c1aa4af6`, `ui/Dockerfile`) que instala Chromium de Playwright antes de copiar los manifiestos en la imagen `ui`. Es una optimización de capas de build; no cambia la arquitectura, el stack ni las pruebas descritas.
- status: sin cambios. No resuelve ni abre pendientes, ramas ni hallazgos.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| (ninguna) | | | |

## Inconsistencias en los repos
Ninguna detectada. Nota informativa: el Dockerfile fija `PLAYWRIGHT_VERSION=1.66.0` y pide mantenerla igual a `@playwright/test` en `pnpm-lock.yaml`; no se verificó que hoy coincidan.

## Dudas para la usuaria
Ninguna.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-18.md
