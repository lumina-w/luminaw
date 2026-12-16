# Reporte de sync de docs (2026-12-16, incremental)

Repos: terracore-back `01f7882`, terracore-front `65995d2` y terracore-page `f72a3b3` (sin cambios en front ni page).

## Docs actualizados
- `context`: nota del sync; sin cambios de stack.
- `data-model`: `StockMovement.reverses` y migración `inventory/0024` (con relleno).
- `product`: inversión única de movimientos, mínimos de cantidades y pesos, eventos de salud posteriores a la salida del animal.
- `status`: tabla de cambios del 2026-12-14 y 2026-12-15, estado de `ui/`, pendiente de Storybook resuelto.
- `design`: estado real de `ui/` (tokens, 19 átomos, pruebas, sin moléculas ni specs).

## Sin cambios
- `commercial`: ningún cambio afecta planes, límites ni URLs.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| status | `ui/` con 23 átomos y 23 moléculas, specs de diseño | `ui/` tiene fundaciones y 19 átomos; sin moléculas ni specs | Corregido |
| status | Storybook sin historia por componente ni axe | Hay `test:stories`, `test:a11y` y `test:visual` | Marcado como resuelto |
| design | Fuente en specs y `colors_and_type.css` | Ya no existen en `ui/` | Corregido |

## Inconsistencias en los repos (solo reportar)
- La migración `inventory/0024` lleva fecha de generación 2026-11-12 pero se integró el 2026-12-15.
- Las cifras de archivos de `web/` en la tabla de componentes de `design` no se reverificaron (`web/` no cambió en el rango).

## Dudas para la usuaria
- ¿Se aplicó `inventory/0024` en `stg` o producción? No verificado.
- El conteo de 19 átomos incluye `brand-icons`, `swatch` y `typography`; confirmar si se cuentan como átomos.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-16.md
