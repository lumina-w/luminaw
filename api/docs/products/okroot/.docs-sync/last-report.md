# Informe docs-sync OKroot (2026-12-20, modo full)

Commits revisados: okroot-back 9e6241d, okroot-front daf3dd2, okroot-page 59a7255. Solo `okroot-back` cambió desde el último sync (`e12ec898`, PR #263).

## Docs

| Doc | Estado |
|---|---|
| status | Actualizado y renombrado a 2026-12-20: hallazgo #1 resuelto, HEAD y conteos de tests, nuevo hallazgo #28, referencias de línea |
| commercial | Actualizado (acotado): nota de sincronización sobre las macros del escáner; el "No comunicar" se mantiene |
| context | Actualizado: referencia de línea de `SCAN_MODEL` (`api/apps/scanner/services.py:24`) |
| data-model | Sin cambios (las claves de macros de `ScanEntry` ya decían `kcal`) |
| product | Sin cambios |
| design | Sin cambios |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | #1 abierto: el front lee `calories` y no muestra macros | `web/` lee `kcal` y las demás claves de `_MACRO_KEY_MAP` (`e12ec898`) | Pasado a resueltos |
| status | Back: README y CLAUDE dicen 581 tests | Dicen 629, igual que el conteo estático | Corregido |
| status | CHECKPOINT del front: 304 tests en 54 archivos | `web/.claude/CHECKPOINT.md`: 337 en 64 | Corregido; el conteo de `web/` es 306 en 62 |
| commercial | Macros: el front espera `calories` | Resuelto en el código | Nota añadida, comunicación [PENDIENTE] |
| context | `SCAN_MODEL` en la línea 25 | Línea 24 de `api/apps/scanner/services.py` | Corregido |

## Inconsistencias en los repos (solo reportar)

- `web/docs/AUDIT-2026-05-24.md:48` sigue diciendo que las claves de `ScanMacros` son supuestas (`calories`).
- `web/README.md:211` dice 205 tests en 33 archivos; `web/.claude/CHECKPOINT.md` dice 337 en 64; el conteo estático da unos 306 en 62.
- Siguen abiertos: `CLAUDE.md` del monorepo titulado "Root Backend" con estándar de agentes `v0.16.1`; voseo en el prompt del escáner y en el email de vencimiento; "both payment providers" en `README.md` aunque Stripe es el único; precio Pro USD 4.99 (back y app) frente a COP en la landing.

## Docs protegidos

Sin contradicciones nuevas detectadas con business-model, decisions, brand o audit.

## Dudas para la usuaria

- ¿Ya se muestran las macros en la app en vivo? Si es así, ¿se pueden comunicar como funcionalidad (hoy commercial dice "No comunicar")?
- ¿`okroot-front` y `okroot-page` quedan archivados? No tienen commits nuevos desde el 2026-12-15 y el código vive en el monorepo.

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-20.md
