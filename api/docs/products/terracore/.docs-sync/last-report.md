# Reporte de sincronización (incremental, 2026-12-16)

## Docs
- Actualizados: `data-model` (StockMovement.reverses, migración inventory/0024, regla de vacunas fuera del hato y fecha posterior a la salida), `product` (reversa única de movimientos), `status` (sección nueva de `dev` del 2026-12-15).
- Sin cambios: `context`, `design`, `commercial`. Los cambios de `ui/` (fundaciones, átomos, pruebas de Storybook y archivos de marca) y de `docs/` y `page/` no contradicen lo ya documentado; no se auditaron a fondo en modo incremental.

## Desincronizaciones
| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| data-model | Un movimiento podía invertirse sin límite (sin campo) | `StockMovement.reverses` uno a uno; segunda reversa responde 400 | Corregido |
| data-model | `is_expired` / `is_due_soon` sin condición del animal | Exigen `animal_in_herd` | Corregido |

## Inconsistencias en los repos
- Ninguna nueva detectada. El defecto previo de `dose_supply` declarado dos veces sigue anotado en `data-model`; no se re-verificó.

## Dudas
- No verificado si estos cambios ya están en `stg` o `main`.
- `context` describe reglas de vacunas y reversas en general; no se tocó, revisar si se quiere repetir allí la regla nueva.

## Generado por script

- Modo: incremental
- Docs asignados a Claude: context, status, data-model, product, design, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-16.md
