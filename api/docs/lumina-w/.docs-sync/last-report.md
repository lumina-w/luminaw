# Reporte del sync de docs: Lúmina W

> Fecha: 2026-12-13 | Modo: full (auditoría completa)

## Docs

| Doc | Resultado |
|---|---|
| `context` | Actualizado (`context-2026-12-13.md`) |
| `status` | Actualizado (`status-2026-12-13.md`) |
| `product` | Actualizado (`product-2026-12-13.md`) |
| `design` | Actualizado (`design-2026-12-13.md`) |
| `git-flow` | Actualizado (`git-flow-2026-12-13.md`) |
| `secrets-organizacion` | Actualizado (`secrets-organizacion-2026-12-13.md`) |
| `dev-agent` | Actualizado (`dev-agent-2026-12-13.md`) |
| `commercial` | Sin cambios: el código de la oferta (`llms.txt`, `es.ts`, rutas) no cambió desde el 2026-12-05 |

## Desincronizaciones corregidas

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| dev-agent, git-flow | `agents` vigente en `v5` (`v5.0.5`) | `v5` en `v5.0.7`; `v6.0.0` a `v6.1.2` publicados (dev agent pushea como `luminaw-agents`, `docs_path`, arreglos de la review). Los 8 callers siguen en `@v5` | Corregido |
| dev-agent, git-flow | QA agent sin callers entre los repos fuente; review en 7 repos; terracore-page en runner self-hosted | Los 8 llaman `qa-agent.yml` y `shared-claude-code-review.yml`; todo en `ubuntu-latest` | Corregido |
| dev-agent | `verify_commands` de terracore-back y okroot-back con `make` y `backend/` | Comandos sobre `api/` e instalación con `uv export` (monorepos) | Corregido |
| git-flow | Auto-merge y promoción con `PROMOTE_TOKEN`; Dependabot; tabla "Estado por repo" con `agents@v4` | App `lumina-w-automerge`; Renovate en los 8; callers en `engineering-standards@v1.15.8` (terracore-back `@v3.1.3`, okroot-back `@v3.1.0` en release); `ci.yml` por componente con `gate` en los monorepos | Corregido |
| secrets-organizacion | `PROMOTE_TOKEN` y `DEV_STANDARDS_DEPLOY_KEY` usados por los 8 | Ninguno de los 8 los referencia; nuevos `AUTOMERGE_APP_PRIVATE_KEY`, `RELEASE_APP_PRIVATE_KEY`, `AGENTS_APP_PRIVATE_KEY`, `STANDARDS_READ_APP_PRIVATE_KEY`, variable `AGENTS_APP_CLIENT_ID` | Corregido |
| context | `docs.dir: docs/lumina-w` y `roadmap` gestionado; sin checkpoint en luminaw-page ni blog-w; `OS_API_URL` en `.env.example` | `api/docs/lumina-w`, sin `roadmap`; ambos tienen `.claude/CHECKPOINT.md`; variables retiradas | Corregido |
| context, product | Repos de TerraCore y OKroot separados | `okroot-back` (renombrado `lumina-w/okroot`) y `terracore-back` son monorepos con `web/`, `ui/`, `page/`, `docs/` | Corregido |
| design | `CLAUDE.md` de luminaw-page con `#fafafa` y reglas | `CLAUDE.md` solo importa `AGENTS.md`; ahora `AGENTS.md` y `README.md` dicen `#fafafa` | Corregido |
| status | Hallazgos de `api/contact.ts`, `OS_API_URL`, Dependabot, checkpoint | Resueltos en los repos | Movidos a "Resuelto" |

## Inconsistencias en los repos (solo reporte)

- `agents` README: dice que la versión vigente es `v5`, lista callers viejos de QA y review, comandos viejos de terracore-back y okroot-back, y el nombre `luminaw-os-back`.
- Los 8 `claude.yml` siguen en `agents@v5` y con `docs_repo: <proyecto>-docs` (okroot-docs archivado). En terracore-back y okroot-back `verify_commands` solo cubre `api/`.
- terracore-front y okroot-front mandan `repository_dispatch` a `deploy-on-dispatch.yml`, que ya no existe en los monorepos.
- `api/docs/roadmap.md` de okroot-back dice que la migración no tiene PR, pero #228 ya entró a `dev`; los roadmaps de okroot y terracore citan los docs en `luminaw-os-back`.
- Review de Claude en rojo en PRs de bots (luminaw-page, blog-w, terracore-back) y rechazo de `lumina-w-release[bot]` (roadmap de `agents`).
- `brand` (protegido) contradice el código: dice que blog-w usa Poppins + Raleway y tarjetas `rounded-2xl` con sombra (hoy Cabinet Grotesk + Switzer desde Fontshare, `src/app/layout.tsx`), y presenta "Root" en `wavival.dev/root` con repos `okroot-*` separados (hoy OKroot en `okroot.co`, monorepo `lumina-w/okroot`). No editado.
- `docs-sync.config.yml` lista `okroot-back` (renombrado) y repos que se van a archivar; su comentario dice `luminaw-os-back`. No editado.

## Dudas para la usuaria

1. ¿Cuándo pasan los callers de IA de `agents@v5` a `@v6`? ¿`AGENTS_APP_PRIVATE_KEY` y `AGENTS_APP_CLIENT_ID` ya están en la organización?
2. ¿Cambiamos las fuentes de `docs-sync.config.yml` cuando se archiven `okroot-front`, `okroot-page`, `terracore-front` y `terracore-page` (y `okroot-back` a `okroot`)?
3. ¿`PROMOTE_TOKEN` sigue siendo tu PAT? Hoy solo lo usan `dev-agent.yml`, `qa-agent.yml` y `docs-sync.yml` de `agents`. ¿`DEV_STANDARDS_DEPLOY_KEY` se puede retirar?
4. ¿Actualizamos a mano `brand` con la tipografía actual de blog-w y el paso de Root a OKroot?

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, product, design, git-flow, secrets-organizacion, dev-agent, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-13.md, api/docs/lumina-w/checkpoint-2026-12-13.md
