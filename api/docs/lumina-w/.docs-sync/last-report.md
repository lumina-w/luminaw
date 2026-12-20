# Reporte del sync de docs: 2026-12-20 (auditoría completa)

## Docs

| Doc | Resultado |
|---|---|
| `context` | Actualizado (`context-2026-12-20.md`) |
| `product` | Actualizado (`product-2026-12-20.md`) |
| `design` | Actualizado (`design-2026-12-20.md`) |
| `status` | Actualizado (`status-2026-12-20.md`) |
| `commercial` | Sin cambios: lo que depende del código (rutas, Calendly, `need`/`stage`, estado de productos, `llms.txt`) sigue igual en `luminaw-page` `dcd2941` |
| `git-flow`, `dev-agent`, `secrets-organizacion` | Sin cambios: ya reflejaban `agents` `56227ae` y desde el 2026-12-15 ningún repo fuente cambió `.github/` |

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| context | Callers en `engineering-standards@v1.13.0`/`v1.12.0` | `@v1.15.8` en luminaw-page y blog-w | Corregido |
| context | `.env.example` de luminaw-page con `OS_API_URL` y `OS_CATALOG_TOKEN` | Se quitaron el 2026-12-07 (`61a49c8`) | Fila borrada |
| context, status | Ninguno de los dos repos tiene `.claude/CHECKPOINT.md` | Los dos lo tienen desde el 2026-12-07 | Corregido; pendiente de status movido a resuelto |
| context | `docs.dir: docs/lumina-w` y `roadmap` entre los docs gestionados | `api/docs/lumina-w`; `roadmap` ya no está en `managed` | Corregido |
| product, status, design | `docs/ROADMAP.md` (luminaw-page), `ROADMAP.md` (blog-w) | `docs/roadmap.md` en los dos desde el 2026-12-09 | Referencias actualizadas |
| product, status | Pendiente: lanzar `Release` con la 1.0.0 | El roadmap de blog-w dice "Only tag `v1.0.0`" y pide pasar a `shared-release-flow.yml` | Reescrito (tag no verificado) |
| design | Reglas de diseño en `CLAUDE.md` de luminaw-page; `CLAUDE.md`/`README.md` con `--bg-page #fafafa` | `CLAUDE.md` se redujo a 24 líneas que remiten a `AGENTS.md`; ya no aparece `#fafafa` | Fuentes corregidas y hallazgo marcado como resuelto |
| status | Hallazgos abiertos: `api/contact.ts` en los docs de luminaw-page, `dependabot.yml` en terracore-back/page | Corregidos el 2026-12-05 (`fad92c8`) y el 2026-12-07 (`a6fede07`, `57d77a6`) | Movidos a resuelto |
| status | okroot: claves de `ScanMacros` por confirmar | okroot-back `e12ec898` (2026-12-16) | Movido a resuelto |
| status | Tags de `agents` hasta `v5.0.5` | `v5` = `v5.0.7`, `v6` = `v6.1.2`; `v2` y `v3` no están en el clon | Corregido |
| status | Rutas de TerraCore `docs/ROADMAP.md`, `backend/...` | Monorepo: `api/docs/roadmap.md`, `api/...`, `docs/roadmap.md` del front | Corregidas; 5 pendientes que ya no figuran en los roadmaps marcados "si se resolvió: no verificado" |
| status | No registraba que okroot-back es monorepo ni que los dos backends sirven catálogo y API interna para Lumina OS | `759016ba`, `07e0f7a5` (okroot), `9475228e`, `2d2bab22` (terracore) | Agregado |

## Inconsistencias en los repos (solo reporte)

- luminaw-page y blog-w: la review de Claude falla en los PRs de bots y bloquea la promoción (sus roadmaps; blog-w #181). La corrección está en `agents` `v6.1.1`, pero los 8 repos siguen en `@v5`.
- Los 8 `claude.yml` siguen pasando `docs_repo: <proyecto>-docs`. terracore-back y okroot-back ya son monorepos y podrían usar `docs_path`, que requiere `@v6`.
- README de `agents`: dice que `shared-claude-code-review.yml` se usa en 7 repos; lo llaman los 8.
- blog-w: `claude.yml` sigue sin `npm test` en `verify_commands`.
- luminaw-page: `DESIGN.md`, `README.md` y `AGENTS.md` siguen mencionando el video `/videos/terracore.mp4`, que no existe.
- **Doc protegido `brand`** (no editado): dice que blog-w usa Poppins + Raleway vía `next/font/google`. `src/app/layout.tsx` de blog-w carga Cabinet Grotesk + Switzer desde Fontshare.
- **Doc protegido `business-model`**: sigue siendo el placeholder "Pendiente.".

## Dudas para la usuaria

- ¿Se pasan los `claude.yml` a `agents@v6`? Eso arreglaría la review que bloquea las promociones y permitiría `docs_path`. Antes hay que confirmar que `AGENTS_APP_PRIVATE_KEY` y `AGENTS_APP_CLIENT_ID` existen en la organización.
- ¿Se actualiza a mano el doc `brand` (tipografía de blog-w)?
- `commercial` todavía cita otros docs por nombre de archivo con fecha (`product-2026-09-24.md`, etc.). Por ser un doc acotado no se tocó. ¿Se cambian a mano por el tipo de doc?

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, product, design, git-flow, secrets-organizacion, dev-agent, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-20.md
