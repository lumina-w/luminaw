# Reporte del sync de docs: Lúmina W

Fecha: 2026-12-27 | Modo: full (auditoría completa)

## Docs

| Doc | Estado |
|---|---|
| context | Actualizado (`context-2026-12-27.md`) |
| status | Actualizado (`status-2026-12-27.md`) |
| product | Actualizado (`product-2026-12-27.md`) |
| design | Actualizado (`design-2026-12-27.md`) |
| git-flow | Actualizado (`git-flow-2026-12-27.md`) |
| secrets-organizacion | Actualizado (`secrets-organizacion-2026-12-27.md`) |
| dev-agent | Actualizado (`dev-agent-2026-12-27.md`) |
| commercial | Sin cambios: URLs, estados de producto y contactos siguen iguales en el código |

Commits nuevos desde el último sync: solo terracore-back `c1aa4af6` (Chromium en la imagen de `ui/`) y okroot-back `e12ec898` (macros del escáner con `kcal`). El resto de cambios salió de la auditoría: ya estaban en `dev` y los docs no los reflejaban.

## Desincronizaciones

| Doc | Qué decía | Qué dice el repo | Acción |
|---|---|---|---|
| git-flow, secrets-organizacion | El auto-merge y la promoción usan `PROMOTE_TOKEN` | Usan la App `lumina-w-automerge` (`AUTOMERGE_APP_PRIVATE_KEY`); ningún workflow de los 8 referencia `PROMOTE_TOKEN` | Corregido |
| git-flow | Dependabot en terracore-back, terracore-page y okroot-page; scopes sin `release` | Los 8 usan Renovate, ninguno tiene `dependabot.yml`; la sección compartida suma el scope `release` y las reglas de Renovate, `lumina-w-release` y CODEOWNERS | Corregido |
| git-flow, dev-agent | Ningún repo fuente llama al QA agent; review de Claude en 7 | Los 8 tienen `qa.yml` y `claude-code-review.yml` (`@v5`) | Corregido |
| git-flow, dev-agent | terracore-page en runner self-hosted | `ubuntu-latest` desde el 2026-12-06 (`cd8cb5e`) | Corregido |
| git-flow | Tabla "Estado por repo" con `agents@v4`; CD de terracore-back y okroot-back en `cd-production.yml` y `deploy-on-dispatch.yml` | Callers en `@v5`; los dos monorepos usan `cd.yml` y un `ci.yml` por componente | Tabla rehecha |
| secrets-organizacion | `DEV_STANDARDS_DEPLOY_KEY` en los 8 | Ningún caller lo referencia; hay secrets nuevos `RELEASE_APP_PRIVATE_KEY` y `STANDARDS_READ_APP_PRIVATE_KEY` | Corregido (niveles no verificados) |
| dev-agent | `v5` = `v5.0.5`; comandos de terracore-back y okroot-back con `make` y `.` | `v5` = `v5.0.7`; comandos sobre `api/` del monorepo | Corregido |
| context | `docs.dir: docs/lumina-w`, `roadmap` gestionado, horario del caller no verificado; ningún sitio con checkpoint; `OS_API_URL` en `.env.example` | `api/docs/lumina-w`, sin `roadmap`; caller `@v6` a las 11, 12 y 13 UTC; los dos sitios tienen `.claude/CHECKPOINT.md`; `OS_API_URL` retirada | Corregido |
| design | Reglas de diseño en `CLAUDE.md`; `AGENTS.md` corregido a `#faf9f6` | Las reglas están en `AGENTS.md` (`75a7902`), que volvió a decir `--bg-page #fafafa` | Corregido |
| status | Pendiente de `ScanMacros`, checkpoint de luminaw-page, hallazgos de `api/contact.ts`, `OS_API_URL` y Dependabot | Resueltos en los repos | Movido a "Resuelto" |

## Inconsistencias en los repos (solo reporte)

- **Config del sync**: `docs-sync.config.yml` sigue leyendo `luminaw-page` y `blog-w`, pero desde el 2026-12-12 su código está en `page/` y `blog/` de `lumina-w/luminaw` (y terracore-front, terracore-page, okroot-front y okroot-page se importaron en los monorepos de su producto). Si los repos originales están congelados, los docs describen código viejo.
- README de `agents`: dice que la review de Claude está "in use by 7 repos" (hoy son 8), que el QA agent solo está en Lumina OS y Mikairo (hoy también en los 8), y que `docs-sync.yml` está fijado a `@v5` con carpetas `docs/...` (el caller usa `@v6` y `api/docs/...`).
- blog-w: `claude.yml` y `qa.yml` no tienen `npm test`, aunque su `CLAUDE.md` y su CI lo exigen.
- terracore-page: su `qa.yml` no tiene los `extra_allowed_tools` de su `claude.yml`.
- luminaw-page: `AGENTS.md` y `README.md` dicen `--bg-page #fafafa` (el código usa `#faf9f6`); `DESIGN.md` sigue desactualizado.
- Los seis workflows "idénticos" de la sección compartida difieren en terracore-back y okroot-back (`engineering-standards@v3.1.5`).
- Protegidos: `business-model` sigue siendo un placeholder; no hay contradicciones con el código. No se editó.

## Dudas para la usuaria

1. ¿`luminaw-page` y `blog-w` (y los repos front y page de TerraCore y OKroot) quedaron archivados? Si sí, ¿cambiamos las fuentes del config a `lumina-w/luminaw` (`page/`, `blog/`) y a los monorepos?
2. ¿Ya existen en la organización `AUTOMERGE_APP_PRIVATE_KEY`, `RELEASE_APP_PRIVATE_KEY`, `STANDARDS_READ_APP_PRIVATE_KEY`, `AGENTS_APP_PRIVATE_KEY` y la variable `AGENTS_APP_CLIENT_ID`? ¿Se pueden retirar `PROMOTE_TOKEN` (solo lo usan los workflows de `agents`) y `DEV_STANDARDS_DEPLOY_KEY`?
3. ¿terracore-back, terracore-front, okroot-back y okroot-front son públicos? Todo su CI corre en `ubuntu-latest`, pero el README de `agents` dice que un repo privado necesita un runner self-hosted.

## Generado por script

- Modo: full
- Docs asignados a Claude: context, status, product, design, git-flow, secrets-organizacion, dev-agent, commercial
- Docs generados por script: api/docs/lumina-w/changelog-2026-12-27.md
