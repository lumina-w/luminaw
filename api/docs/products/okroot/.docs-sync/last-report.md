# Reporte de sincronización: OKroot (2027-01-02, incremental)

## Docs
- status: actualizado (renombrado a 2027-01-02). Hallazgo #1 (macros `kcal` vs `calories`) pasa a "Resueltos según el código".
- commercial: actualizado (renombrado a 2027-01-02). La línea de macros ya no dice que no se muestran; comunicarlo queda [PENDIENTE].
- product: sin cambios (no menciona las claves de macros).

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status #1 | Front lee `calories` y descarta el objeto | `scannerMapper.ts` y `scanner.ts` leen `kcal`; se añadieron `serving` y `sugars_g` (`e12ec898`) | Movido a resueltos |
| commercial | Macros no se muestran, no comunicar | Corregido el mapeo en el front | Actualizado, claim [PENDIENTE] |

## Inconsistencias en los repos
- El README del front podría seguir diciendo que los nombres de `ScanMacros` son supuestos: No verificado en este sync.

## Dudas para la usuaria
- ¿Se puede comunicar el escáner con macros? Falta verificarlo en la app en vivo.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: status, product, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2027-01-02.md
