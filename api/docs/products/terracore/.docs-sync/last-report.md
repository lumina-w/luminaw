# Reporte docs-sync TerraCore (2026-12-27, modo full)

Repos en `dev`: terracore-back `e373393` (rango `01f7882..e373393`, 1 commit: `c1aa4af`, `ui/Dockerfile`), terracore-front `65995d2` y terracore-page `f72a3b3` sin commits nuevos. Como la auditoría es completa, también se revisó el rango `e756700..01f7882` contra los docs que lo habían cubierto solo en parte.

## Docs

| Doc | Resultado |
|---|---|
| design | Actualizado (`design-2026-12-27.md`). Reescritas las partes de `ui/`: la biblioteca se rehízo el 2026-12-14 y 2026-12-15 (fundaciones con tokens DTCG claro/oscuro, 20 átomos nuevos, sin moléculas ni specs ni `colors_and_type.css`); la app pinta con `web/src/components/legacy-ui/` y `legacy-theme.css`. Se conservaron landing, reglas de contenido e inconsistencias aún vigentes |
| status | Actualizado (`status-2026-12-27.md`). Conteos recalculados, sección nueva "Integrado en `dev` del 2026-12-14 al 2026-12-16 (`ui/`)", resueltos los seguimientos de pruebas de historias y axe de `ui/`, y anotado el renombre pendiente del repo |
| context | Actualizado (`context-2026-12-27.md`). Solo la fila Frontend del Tech stack (qué contiene `ui/`) |
| data-model, product | Sin cambios: `inventory/0024` y las reglas del 2026-12-15 ya estaban documentadas; el commit nuevo no los afecta |
| rollback-main | Sin cambios. El procedimiento no cambia con el commit nuevo |
| commercial | Sin cambios. Ningún cambio en planes, límites ni URLs |

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| design | `ui/src/atoms/` 23 archivos y `ui/src/molecules/` 23; specs y `colors_and_type.css` en `ui/`; `web/` importa `@terracore/ui/theme.css` | 20 átomos, sin moléculas ni specs; `web/src/index.css` importa `./styles/legacy-theme.css` | Corregido |
| design | Estados success `#4CAF50`, warning `#FFC107`, error `#F44336`, info `#2196F3`; Poppins como display; escala hasta 56 px | Tokens: `#059669`, `#A16207`, `#DC2626`, `#3B82F6`; sin Poppins en tokens; escala hasta 36 px (`4xl`) | Corregido |
| design | La app carga fuentes de Google Fonts | Fuentes servidas por `@terracore/ui/fonts.css` (`@fontsource`), importadas en `web/src/main.tsx` | Corregido |
| status | Conteos 2026-12-15: 176 migraciones, 154 archivos de test con 2624 funciones, 320 tests front | 177, 164, 2755, 321 | Agregada línea nueva (se conserva la histórica) |
| status | Seguimiento "Storybook de `ui/` sin una historia por componente ni auditoría axe" | `test:stories`, `test:a11y`, `test:visual` existen (`292167f`) | Marcado resuelto |

## Inconsistencias en los repos (solo reportar)

- `README.md` y `deploy/DEPLOYMENT.md` de terracore-back ya clonan `lumina-w/terracore.git`, pero el remoto sigue siendo `lumina-w/terracore-back` y el roadmap deja el renombre para cuando el monorepo llegue a `main`. Seguir esos pasos hoy falla.
- `api/docs/roadmap.md` (línea "Done on the branch") todavía describe `ui/` con "los 46 componentes genéricos" y "web los importa desde `@terracore/ui/...`", lo que ya no es cierto desde `c1dcd8f`.
- `ui/Dockerfile` fija `PLAYWRIGHT_VERSION=1.66.0` a mano; si `@playwright/test` del lockfile cambia, la etapa `dev` descarga otro Chromium (el propio comentario lo advierte).

## Dudas para la usuaria

- ¿Ya se renombró el repositorio o se mantiene `terracore-back` hasta la promoción a `main`?
- Estado de `stg`, `main`, branch protection y secrets: sigue **No verificado** (los clones solo traen `dev`).

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, data-model, product, design, rollback-main, commercial
- Docs generados por script: api/docs/products/terracore/changelog-2026-12-27.md
