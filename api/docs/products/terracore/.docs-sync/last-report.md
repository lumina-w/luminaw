# Reporte de sincronización TerraCore (2026-12-31, incremental)

## Docs
| Doc | Resultado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |

## Cambios revisados
- terracore-back `c1aa4af6` (2026-12-16), `build(ui)`: `ui/Dockerfile` instala Chromium (Playwright 1.66.0) antes de copiar los manifests, para cachear la capa más lenta. Es un detalle de build de la imagen de pruebas de `ui`; ni `context` ni `status` lo mencionan ni lo contradicen, así que no se editaron ni se renombraron.

## Desincronizaciones
Ninguna.

## Inconsistencias en los repos
Ninguna detectada en este alcance.

## Dudas para la usuaria
Ninguna.

*Sincronizado: 2026-12-31 | Commits revisados: terracore-back e373393*

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-31.md
