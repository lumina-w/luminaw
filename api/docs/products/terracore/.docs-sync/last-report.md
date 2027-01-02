# Reporte de sincronización de docs TerraCore (2027-01-02, incremental)

## Docs
| Doc | Resultado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

## Motivo
El único cambio desde el último sync es en `terracore-back` (`01f7882..e373393`): el commit `c1aa4af6` (`build(ui): install chromium before the manifests in the ui image`), que solo toca `ui/Dockerfile`. Mueve la instalación de Chromium (Playwright 1.66.0) antes de copiar los manifiestos para reutilizar la capa de la imagen. No cambia stack, conteos, pendientes, ramas ni hallazgos que recojan `context` o `status`.

## Desincronizaciones
Ninguna.

## Inconsistencias en los repos
Ninguna detectada. El Dockerfile indica que la versión de Playwright debe coincidir con `@playwright/test` en `pnpm-lock.yaml`. No lo verifiqué.

## Dudas para la usuaria
Ninguna.

*Sincronizado: 2027-01-02 | Commits revisados: terracore-back e373393*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2027-01-02.md
