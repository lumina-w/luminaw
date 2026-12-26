# Reporte de sincronización: OKroot (2026-12-26, incremental)

## Docs
- status: actualizado (`status-2026-12-26.md`).
- commercial: actualizado (`commercial-2026-12-26.md`).
- product: sin cambios (el cambio es una corrección de claves; las macros ya figuraban en el escáner).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | Hallazgo #1: el front lee `calories` y no muestra macros | `e12ec898` hace que el front lea `kcal`, `protein_g`, `carbs_g`, `fat_g`, `fiber_g`, `sugars_g`, `serving` | Movido a resueltos; HEAD de okroot-back a 9e6241d |
| commercial | Macros no se muestran, no comunicar | Corregido en el código | Nota sincronizada; comunicación queda [PENDIENTE] |

## Inconsistencias en los repos
- Ninguna nueva. El pendiente "Align the scanner macro keys" se quitó de los roadmaps en el mismo commit.

## Dudas
- ¿Se puede comunicar la lectura de macros? Falta verificarla en la app en vivo.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-26.md
