# Reporte de sincronización de docs (2026-12-22, incremental)

## Docs
| Doc | Resultado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

## Cambios revisados
- terracore-back `dev` 01f7882..e373393: un commit (c1aa4af6, `build(ui): install chromium before the manifests in the ui image`) que solo modifica `ui/Dockerfile`: instala Chromium (Playwright 1.66.0) antes de copiar los manifiestos para cachear la capa. Es un detalle de build de la imagen `ui` (Storybook y pruebas) y no cambia funcionalidad, stack, conteos, pendientes ni hallazgos de los docs de la lista.

## Desincronizaciones
Ninguna.

## Inconsistencias en los repos
Ninguna detectada en este cambio.

## Dudas para la usuaria
Ninguna.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-22.md
