# Reporte de sincronización de docs (2026-12-22)

Modo: incremental.

## Docs

| Doc | Estado |
|---|---|
| context | Sin cambios |
| status | Sin cambios |
| product | Sin cambios |
| commercial | Sin cambios |

Motivo: los únicos cambios desde el último sync son dos commits de infraestructura de UI, sin efecto en estos docs:

- terracore-back c1aa4af6: `ui/Dockerfile` instala chromium antes de los manifests.
- okroot-back e12ec898: el mapper del scanner lee los macros bajo la clave `kcal` (código de `web/` y roadmaps internos del repo).

## Desincronizaciones

Ninguna encontrada.

## Inconsistencias en los repos

Ninguna encontrada.

## Dudas para la usuaria

Ninguna.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, product, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-22.md
