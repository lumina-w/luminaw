# Reporte docs-sync TerraCore (2026-12-20, modo full)

Rango: back `01f7882..e373393` (1 commit sin merges, `c1aa4af`, solo `ui/Dockerfile`); front `65995d2` y page `f72a3b3` sin commits nuevos. En la auditoría completa se revisaron también los cambios de `e756700..e373393` (librería `ui/`, `web/`, `deploy/`, `.github/`).

## Docs

| Doc | Estado |
|---|---|
| design | Actualizado (`design-2026-12-20.md`): reescrito sobre `ui/` vaciado a sus fundamentos |
| status | Actualizado (`status-2026-12-20.md`): conteos, nueva fila `c1aa4af`, pendientes del monorepo revisados |
| context | Actualizado (`context-2026-12-20.md`): fila Frontend y Tests sobre `ui/`, nota del renombre del repo |
| data-model | Actualizado (`data-model-2026-12-20.md`): campo `StockMovement.reverses` en la tabla de entidades |
| product | Sin cambios (las reglas del 2026-12-15 ya estaban; ningún cambio de producto en el rango) |
| rollback-main | Sin cambios (`deploy/` y `.github/` sin cambios salvo una URL de clonado que el doc no usa) |
| commercial | Sin cambios (sin cambios de código en planes, límites ni URLs) |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| design | `ui/` con `colors_and_type.css`, `components-spec.md`, `molecules-spec.md`, `organisms-spec.md`, 23 átomos y 23 moléculas | Desde el 2026-12-14 (roadmap, fase 3b) `ui/` tiene tokens DTCG, páginas Foundations, 20 átomos nuevos, `cn` y archivos de marca; no hay moléculas ni specs; la app usa `web/src/components/legacy-ui/` y `legacy-theme.css` | Reescrito |
| design | Tipografía de 11 a 56 px; app con fuentes de Google Fonts | Tokens y tema de la app: 11 a 36 px; fuentes servidas desde `@terracore/ui/fonts.css` (`web/src/main.tsx`) | Corregido |
| design | Estados de color de `colors_and_type.css` | Ese archivo ya no existe; tabla rehecha con los tokens de `ui/` y lo que pinta la app | Corregido |
| context | Componentes genéricos (átomos y moléculas) en `ui/` | Ver fila anterior | Corregido |
| status | Storybook de `ui/` sin una historia por componente ni axe | 20 átomos con historia; `test:stories`, `test:a11y`, `test:visual` existen pero CI no los corre | Marcado resuelto en parte |
| status | Conteos del 2026-12-15 (176 migraciones, 154 archivos y 2624 tests) | 177 migraciones, 164 archivos, 2755 funciones `test_` | Fila nueva |
| data-model | `StockMovement` sin `reverses` en la tabla de entidades | `reverses` OneToOne, SET_NULL, inverso `reversed_by` (`api/inventory/models.py`) | Agregado |

## Inconsistencias en los repos (solo reporte)

- Commit `de0c6b8` dice que el repo se renombró a `lumina-w/terracore` y que front, page y docs quedaron archivados; `api/docs/roadmap.md` mantiene sin marcar "Rename the repository to `terracore`" y el archivado. El remoto de la fuente sigue siendo `terracore-back`.
- `ui/README.md` dice que la librería tiene "the foundations (tokens and their Storybook pages), the atoms and `cn`", y la fase 3b del roadmap dice que `ui/` tiene "the tokens, the Foundations pages and `cn`" (sin átomos): la fase 5 los agregó después.
- `page/lighthouserc.json` existe, pero ningún workflow lo usa.
- Los estados de color de `ui/` (success `#059669`, warning `#A16207`, danger `#DC2626`) difieren de los de la app (`#10B981`, `#EAB308`, `#EF4444`); está previsto alinearlos en la fase 8.

## Dudas para la usuaria

- ¿Ya se hizo en GitHub el renombre a `lumina-w/terracore` y el archivado de los repos viejos? Si es así, conviene actualizar las fuentes del sync y la tabla de repos de `context`.
- Docs protegidos: `brand` no cita `colors_and_type.css` ni los tokens `--tc-*`, así que no hay contradicción que reportar sobre esto. No se editó.

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, rollback-main, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-20.md
