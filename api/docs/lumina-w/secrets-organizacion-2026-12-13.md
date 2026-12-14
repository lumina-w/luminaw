# Secrets de GitHub a nivel de organización

> Vive en el repo `lumina-w/luminaw` (antes `luminaw-os-back`), `api/docs/lumina-w/`, desde el 2026-12-04; antes en `lumina-w/luminaw-docs`. Aplica a toda la organización.

> Última actualización: 2026-12-13. Niveles (organización o repositorio) verificados el 2026-09-18 con `gh secret list` y la visibilidad de los de organización tomada de la configuración el 2026-09-23. En este sync solo se verificó qué workflows los **referencian** (`grep secrets.` sobre la rama `dev` de cada repo y `main` de `agents`, 2026-12-13), no su nivel, su visibilidad actual ni su existencia; donde se dice "organización" para un secret nuevo, la fuente es el README de `agents` o el inventario de `api/docs/roadmap.md` de terracore-back.

Registro de los secrets de GitHub Actions que viven en la organización
`lumina-w` y no en cada repo. Aquí solo van **nombres y ubicación**, nunca
valores.

## Secrets de organización

| Secret | Visibilidad (2026-09-23) | Lo referencian hoy | Notas |
|---|---|---|---|
| `CLAUDE_CODE_OAUTH_TOKEN` | Todos los repos | `agents/dev-agent.yml` (los 8 `claude.yml`, `secrets: inherit`), `agents/shared-claude-code-review.yml` (los 8 `claude-code-review.yml`, que lo pasan por nombre), `agents/qa-agent.yml` (obligatorio; los 8 `qa.yml` desde el 2026-12-07) y `agents/docs-sync.yml` (caller en el repo de estos docs) | Token de la suscripción de Claude. El roadmap de okroot anota que la dueña lo renovó durante la migración a monorepo |
| `DOCS_SOURCES_READ_TOKEN` | 11 repos (8 de código + 3 `*-docs`) en 2026-09-23; si ya incluye el repo de estos docs, que hoy llama a `docs-sync.yml`: no verificado | `agents/docs-sync.yml` (obligatorio, lee los repos fuente), `agents/dev-agent.yml` y `agents/qa-agent.yml` (opcional: clonan `<proyecto>-docs` y `engineering-standards` en solo lectura; sin él, `engineering-standards` se intenta clonar de forma anónima) | Fine-grained PAT, Contents: Read-only, sobre los repos de código, `agents` y los `*-docs` (README de `agents`). Si cubre `engineering-standards` y el repo renombrado `lumina-w/okroot`: no verificado. Rotar antes de que expire |
| `PROMOTE_TOKEN` | 8 repos de código (2026-09-23) | Solo `agents`: `dev-agent.yml` (opcional: commitea el checkpoint y marca el PR como listo), `qa-agent.yml` (recomendado: abre el issue de bug como persona) y `docs-sync.yml` (necesario en la práctica: abre el PR del sync). Ningún workflow de los 8 repos ni el `automerge.yml`/`release.yml` de `agents` lo referencian ya: desde el 2026-12-06 el auto-merge y la promoción usan `AUTOMERGE_APP_PRIVATE_KEY` | PAT o App token: con el `GITHUB_TOKEN` el push no dispararía workflows. Sin él, los PRs del dev agent quedan en draft. Al 2026-12-06 era el PAT de la usuaria; si sigue siéndolo: no verificado |
| `AUTOMERGE_APP_PRIVATE_KEY` | Organización según el inventario de terracore-back (`api/docs/roadmap.md`); visibilidad no verificada | `promote-dev-to-stg.yml` y `update-behind-prs.yml` de los 8 (por nombre), `automerge-dev.yml` de los 8 (`secrets: inherit`), y `automerge.yml` y `update-behind-prs.yml` de `agents` | Clave privada de la GitHub App `lumina-w-automerge`, que arma el auto-merge a `dev`, actualiza ramas atrasadas y corre la promoción `dev -> stg` (ver `git-flow`). Referenciado desde el 2026-12-06 (blog-w `4fe959e`, "use engineering-standards v1.0.1"). El client id de la App: dónde vive, no verificado |
| `RELEASE_APP_PRIVATE_KEY` | Organización según el inventario de terracore-back | `release.yml` de terracore-back y okroot-back (`shared-release-flow.yml`) y `release.yml` de `agents` | Clave de la App `lumina-w-release`, que publica releases y abre los PRs de actualización de engineering-standards |
| `AGENTS_APP_PRIVATE_KEY` (con la variable `AGENTS_APP_CLIENT_ID`) | Organización según el README de `agents` | `agents/dev-agent.yml` desde `v6.0.0` (obligatorio). Ningún caller de los 8 usa `v6` todavía | Emite el token de la App `luminaw-agents` (Contents, Pull requests, Issues y Workflows en escritura) con el que el dev agent pushea y abre su PR. Si ya existe en la organización: no verificado |
| `GITLEAKS_LICENSE` | 2 repos (terracore-back, terracore-front) | `ci.yml` de los 8 repos de código, que lo pasan a `shared-gitleaks.yml` (`engineering-standards@v1.15.8`; terracore-back `@v3.1.3`); okroot-back además en `security.yml` (gitleaks en pushes y semanal, #231); `standards-checks.yml` de `agents` | El inventario de terracore-back lo lista como de organización. La visibilidad registrada cubre solo 2 repos: si ya se amplió a los 8, no verificado. Ver sección abajo |
| `BRANCH_PROTECTION_TOKEN` | No verificado | `repo-sync.yml`, que el 2026-12-05 se movió de `agents` a `engineering-standards` (no es fuente de este sync) | Según el README de `agents` del 2026-11-28: fine-grained PAT con Administration: write y Contents: read sobre los repos de `repo-sync.config.yml`, más Contents: read sobre `dev-standards`; nadie lo había creado. Al 2026-12-06 era el PAT de la usuaria (según luminaw-a7). Estado actual: no verificado |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | 3 repos `*-docs` | Ningún workflow | Lo usaba el espejo a Drive de `docs-sync.yml`, retirado el 2026-09-23 (agents `b849a61`, tag `v4.2.0`). No verificado si el secret sigue existiendo |

Eliminado el 2026-09-23: `GH_READ_TOKEN` (solo lo usaba el sync viejo a Drive de terracore-back, retirado en el PR #170).

Incidente 2026-09-23: `GOOGLE_SERVICE_ACCOUNT_KEY` de organización se borró por una indicación errónea y se recreó el mismo día con la cuenta de servicio `projects-docs-sync@lumina-w.iam.gserviceaccount.com` (proyecto de GCP `lumina-w`). El mismo día se retiró el espejo a Drive, así que hoy no lo consume nada.

## Secrets y variables de nivel no verificado

| Secret | Lo referencian | Uso |
|---|---|---|
| `NPM_PACKAGES_TOKEN` | `agents/dev-agent.yml` (desde `v4.16.0`) y `agents/qa-agent.yml`, ambos opcionales; ningún caller de los 8 lo pasa por nombre, pero todos usan `secrets: inherit` | Autentica la instalación de paquetes privados `@lumina-w` en GitHub Packages; sin él, los agentes usan el `GITHUB_TOKEN` del workflow (`packages: read`). Si existe y a qué nivel: no verificado |
| `STANDARDS_READ_APP_PRIVATE_KEY` | `standards-checks.yml` de `agents` (lo pasa a `shared-pr-title.yml` y `shared-commitlint.yml`) | Por el nombre, la clave de una App de lectura de los estándares; qué App y a qué nivel: no verificado |
| `DEV_STANDARDS_DEPLOY_KEY` | Ningún workflow de los 8 repos ni de `agents` (verificado el 2026-12-13; los callers lo dejaron de pasar con `engineering-standards` `v1.0.1`, 2026-12-06, por ejemplo blog-w `8e8f308`) | Deploy key de solo lectura del repo privado `@lumina-w/dev-standards`. Candidato a retirar si nada más lo usa (no verificado) |

Variables de organización (no son secrets): `AGENT_TRUSTED_BOTS`, logins de bots separados por coma que `dev-agent.yml` y `qa-agent.yml` aceptan como disparadores (README de `agents`: la GitHub App de Lumina OS), y `AGENTS_APP_CLIENT_ID`, client id de la App `luminaw-agents` que pide `dev-agent.yml` desde `v6.0.0`. Si están cargadas: no verificado.

## GITLEAKS_LICENSE

| Campo | Valor |
|---|---|
| Nivel | Organización `lumina-w` (no repositorio) |
| Repos que lo heredan | `terracore-back`, `terracore-front` (2026-09-18). Los otros 6 lo referencian desde el 2026-09-29/30: si la política de acceso los incluye, no verificado |
| Lo consume | Job `gitleaks` de `.github/workflows/ci.yml` en los 8 repos de código, que llama a `shared-gitleaks.yml` (`lumina-w/engineering-standards@v1.15.8`, terracore-back `@v3.1.3`) y le pasa `secrets.GITLEAKS_LICENSE`; también `security.yml` de okroot-back y `standards-checks.yml` de `agents` |
| Estado | **Confirmado** para terracore-back y terracore-front, 2026-09-18 |

### Por qué existe

`gitleaks/gitleaks-action@v3` exige una licencia cuando el repo pertenece a
una organización. Sin ella el job `Secret scan (gitleaks)` falla en cada PR.
Al definirlo una sola vez en la organización, los repos lo reciben sin
duplicarlo y rotarlo es un único cambio.

Según el comentario del job `gitleaks` en los `ci.yml` (2026-12-13),
también tiene que existir en el almacén de secrets de **Dependabot**: los
workflows disparados por Dependabot no reciben los secrets de Actions. Hoy
el bot de dependencias es Renovate; si el almacén de Dependabot sigue
haciendo falta: no verificado.

### Cómo se confirmó (2026-09-18)

1. `gh secret list -R lumina-w/terracore-back` y
   `gh secret list -R lumina-w/terracore-front`: `GITLEAKS_LICENSE` **no**
   aparece como secret de repositorio en ninguno de los dos.
2. El job `Secret scan (gitleaks)` terminó en `success` en la última
   ejecución verde de `CI` de ambos repos.
3. Ningún job de gitleaks declara `environment:`, así que tampoco puede venir
   de un secret de entorno. La única fuente restante es la organización.

`gh secret list --org lumina-w` devuelve 403 con el token local (requiere
rol de org admin o el scope `admin:org`), así que la verificación directa en
la organización se hace desde la UI:
`github.com/organizations/lumina-w/settings/secrets/actions`.

### Reglas

- No crear un `GITLEAKS_LICENSE` a nivel de repo: taparía el de la
  organización y habría dos valores que rotar.
- Si se crea un repo nuevo en la organización que corra gitleaks, revisar que
  la política de acceso del secret (all repositories o selected
  repositories) lo incluya.
- Si el job de gitleaks empieza a fallar por licencia, revisar primero la
  política de acceso del secret en la organización, después su vigencia, y
  en PRs de Dependabot, el almacén de secrets de Dependabot.

## Secrets que NO son de organización (referencia)

Viven a nivel de repositorio (nivel verificado 2026-09-18 con `gh secret list` para los de terracore; referencias verificadas en `dev` el 2026-12-05).

| Repo | Secret | Uso |
|---|---|---|
| terracore-front | `TERRACORE_BACK_DISPATCH_TOKEN` | `repository_dispatch` hacia terracore-back tras publicar imagen (`cd-staging.yml`; en `cd-production.yml` como `DISPATCH_TOKEN` de `shared-cd-docker-publish.yml`). terracore-back ya no tiene el receptor (`deploy-on-dispatch.yml` se borró con el monorepo); el inventario de terracore-back dice que el secret se borra con el dispatch |
| terracore-front | `VITE_API_URL`, `VITE_GOOGLE_OAUTH_CLIENT_ID`, `VITE_WOMPI_PUBLIC_KEY`, `VITE_WOMPI_BASE_URL` | Build args de la imagen en GHCR (`cd-staging.yml`, y en `cd-production.yml` como `BUILD_ARGS` de `shared-cd-docker-publish.yml`) |
| terracore-back (monorepo) | `VITE_API_URL`, `VITE_GOOGLE_OAUTH_CLIENT_ID`, `VITE_WOMPI_PUBLIC_KEY`, `VITE_WOMPI_BASE_URL` | Build args de `terracore-web` en el job `web-publish` de `cd.yml`, que corre en el entorno `production` o `staging` según la rama; según el inventario, los valores pasan a esos Environments de este repo. Si ya están cargados: no verificado |
| okroot-back (`lumina-w/okroot`) | Ninguno propio de despliegue | Desde el 2026-11-17/18 ya no referencia `HOSTINGER_SSH_KEY`: despliega en el propio VPS desde el runner `[okroot-vps]`, sin salto SSH; desde el monorepo (#228) con el job `deploy` de `cd.yml` (`deploy-on-dispatch.yml` se borró). Las imágenes se construyen en `ubuntu-latest` y el deploy entra a GHCR solo con el `GITHUB_TOKEN` del job (`packages: read`), sin credencial persistente en el VPS. The repo holds no `HOSTINGER_SSH_KEY` (checked 2026-12-06) |
| okroot-front | `OKROOT_BACK_DISPATCH_TOKEN` | `repository_dispatch` hacia okroot-back tras publicar imagen (`cd-production.yml`); el job `verify` falla si `DEPLOY_ENABLED` es `true` y el secret está vacío. Nivel no verificado. El receptor ya no existe en okroot-back; el roadmap de okroot dice que se va con el CD unificado |

`shared-cd-docker-publish.yml` (hoy en `engineering-standards`; terracore-front lo llama como `engineering-standards@v1.15.8`) acepta los secrets opcionales `BUILD_ARGS` y `DISPATCH_TOKEN`; solo lo llama `cd-production.yml` de terracore-front. okroot-back y okroot-front publican con jobs propios desde el 2026-09-29 (#50 y #51).
Variables de repositorio (no son secrets): okroot-back y okroot-front leen la configuración de despliegue de variables con sufijo `_PROD` o `_STG` según la rama (`main` o `stg`), en vez de entornos de GitHub, porque los entornos y los secrets de organización no llegan a repos privados en el plan Free (comentario en `cd-production.yml`). Nombres: okroot-back `DEPLOY_ENABLED_*`, `OKROOT_REPO_PATH_*`, `OKROOT_ENV_FILE_*`, `COMPOSE_PROJECT_NAME_*` y, desde el monorepo, `VITE_API_BASE_URL_*` y `VITE_GOOGLE_CLIENT_ID_*` (`cd.yml`, jobs de `web`); okroot-front `VITE_API_BASE_URL_*`, `VITE_GOOGLE_CLIENT_ID_*`, `DEPLOY_ENABLED_*`. Si están cargadas: no verificado (el roadmap de okroot pide a la dueña comprobar las `VITE_*` copiadas y avisa de la colisión de `DEPLOY_ENABLED_*` entre los dos repos).

Referencias por nombre en `dev` el 2026-12-13: blog-w, luminaw-page, terracore-page y okroot-page: `AUTOMERGE_APP_PRIVATE_KEY`, `CLAUDE_CODE_OAUTH_TOKEN`, `GITLEAKS_LICENSE`; okroot-front suma `OKROOT_BACK_DISPATCH_TOKEN`; terracore-front suma `TERRACORE_BACK_DISPATCH_TOKEN` y los cuatro `VITE_*`; terracore-back suma `RELEASE_APP_PRIVATE_KEY` y los cuatro `VITE_*`; okroot-back suma `RELEASE_APP_PRIVATE_KEY`. Ninguno pasa ya `DEV_STANDARDS_DEPLOY_KEY` ni `PROMOTE_TOKEN`. El dev agent y el QA agent reciben sus secrets con `secrets: inherit`.

blog-w y luminaw-page no referencian secrets propios en sus workflows: sus variables de aplicación viven en Vercel (ver `context`). Desde el 2026-12-05 luminaw-page ya no usa `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `BREVO_API_KEY`, `CONTACT_TO` ni `CONTACT_FROM`, y okroot-page ya no usa `SUPABASE_URL` ni `SUPABASE_SERVICE_ROLE_KEY`: sus formularios mandan los leads a Lumina OS (ver `product`). Si esas variables siguen cargadas en Vercel: no verificado (candidatas a retirar).

---
*Sincronizado: 2026-12-13 | Commits revisados: agents 56227ae, blog-w 1d6d58e, luminaw-page dcd2941, terracore-back 226cc4a, terracore-front 8140a92, terracore-page f72a3b3, okroot-back 27fb822, okroot-front daf3dd2, okroot-page 59a7255*
