# Reporte docs-sync OKroot: 2026-12-27 (modo full)

Commits revisados: okroot-back 9e6241d (desde e5998ac; el último doc citaba e6e8ef1), okroot-front daf3dd2 (sin cambios), okroot-page 59a7255 (sin cambios).

## Docs

| Doc | Estado |
|---|---|
| status | Actualizado (renombrado a 2026-12-27) |
| product | Actualizado (renombrado a 2026-12-27) |
| commercial | Actualizado solo en la parte que depende del código (renombrado a 2026-12-27) |
| context | Sin cambios (revisado: stack, versión de Vite 5 en `web/` y `okroot-front`, apps) |
| data-model | Sin cambios (ya listaba las claves `kcal` de `ScanEntry.macros`; 30 modelos verificados) |
| design | Sin cambios |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | Hallazgo #1 abierto: el front lee `calories` | `web/` del monorepo lee `kcal` (`e12ec898`); `okroot-front` sigue con `calories` | Marcado resuelto en el monorepo, abierto solo en `okroot-front` |
| status | HEAD back `e6e8ef1`, conteos de commits "No verificado" | HEAD `9e6241d`; 2608 / 742 / 647 commits | Actualizado |
| status | Tests back: README y CLAUDE.md "No verificado"; #16 citaba 581 | README y CLAUDE.md dicen 629, igual al conteo | Actualizado |
| status | CHECKPOINT del front 304/54 | `okroot-front/.claude/CHECKPOINT.md` dice 337/64 | Actualizado; sumado conteo de `web/` (62 archivos, unas 306) |
| product | Sin detalle de macros | Claves de la API y qué muestra `MacrosGrid` | Añadida una línea |
| commercial | Macros "no se muestran" | Alineado en el monorepo | Nota sincronizada y [PENDIENTE] verificar en la app en vivo; se conserva "No comunicar" |

## Inconsistencias en los repos (solo reportar)

- `okroot-front` (repo separado) no recibió el arreglo de macros de `e12ec898`; si se sigue desplegando, las macros no se ven.
- `okroot-back/README.md:293` aún dice "both payment providers" (Stripe es el único) y `CLAUDE.md` sigue titulado "Root Backend" (#22, #27).
- Docstring de `Subscription.scans_used` dice "never decremented"; `refund_scan_quota` lo decrementa (#9).
- Voseo en el prompt del escáner y en el email de vencimiento (#10).

## Dudas para la usuaria

- ¿`okroot-front` y `okroot-page` siguen como repos activos o quedan archivados tras el monorepo? Define si el hallazgo #1 sigue vigente.
- ¿La app en vivo ya corre el build del monorepo con el arreglo de macros?

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/okroot/changelog-2026-12-27.md
