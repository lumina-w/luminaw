# Reporte de sync: 2026-12-17 (incremental)

## Docs
| Doc | Resultado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

## Revisión
- Único cambio desde el último sync: `terracore-back` c1aa4af6 (`ui/Dockerfile`): Chromium de Playwright (1.66.0) se instala en la etapa `deps` antes de los manifiestos; la etapa `dev` solo verifica que el navegador coincida. Es un cambio de build de la imagen `ui`, sin efecto sobre conteos, pendientes, ramas, hallazgos ni stack documentado en context y status.
- No se renombró ningún archivo.

## Desincronizaciones
Ninguna.

## Inconsistencias en los repos
Ninguna detectada. Nota menor: `PLAYWRIGHT_VERSION` en `ui/Dockerfile` debe mantenerse igual a `@playwright/test` del lockfile (lo dice el propio Dockerfile).

## Dudas
Ninguna.

*Sincronizado: 2026-12-17 | Commits revisados: terracore-back e373393*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-17.md
