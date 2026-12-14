# Rollback de `main` (procedimiento manual)

Cómo devolver producción a una versión estable anterior cuando un release a
`main` sale mal. Desde el 2026-12-12 (back #438, `chore/monorepo-prep`) API y
app web viven en un solo repo, `terracore-back` en modo monorepo: `api/` (antes
`backend/`), `web/` (importado de `terracore-front`), `ui/`, `page/`, `docs/` y
`deploy/`. El procedimiento es uno solo para los dos componentes.

> **Esto es un procedimiento manual.** No hay workflow de rollback
> automatizado. Cada paso lo ejecuta una persona, y el merge a `main` lo hace
> una persona desde la UI de GitHub. Lo único automático es el deploy que
> dispara cualquier push a `main` (ver "Qué pasa en el VPS").

> Última actualización: 2026-12-13 (rutas, workflows, imágenes y checks llevados al monorepo de back #438). Procedimiento verificado el 2026-09-18 contra `origin/main`; referencias (workflows, checks requeridos, `deploy.sh`, host del VPS) re-verificadas el 2026-09-26 contra `origin/dev` (back `a51ef5e`, front `1171c65`), el 2026-12-06 contra `dev` (back `f4e85bc`, front `928c355`) y el 2026-12-13 contra `dev` (back `394284c`). Solo se leyó `dev`: si `stg` y `main` ya tienen el monorepo y si la dueña ya hizo los pasos únicos del VPS y de GitHub (`deploy/DEPLOYMENT.md § Deploy runner`, "Moving to the monorepo layout") es **No verificado**. Mientras `main` no lo tenga, producción sigue con el procedimiento anterior (`backend/`, `cd-production.yml`, imágenes `terracore-back` y `terracore-front`, `deploy-on-dispatch.yml`), descrito en la versión previa de este documento en el historial de git.

> **Bloqueo posiblemente parcial.** `automerge-dev.yml` es un llamador de
> `lumina-w/engineering-standards` (`@v3.1.3`, `secrets: inherit`) que arma el
> auto-merge como la App `lumina-w-automerge`; su llave es el secret
> `AUTOMERGE_APP_PRIVATE_KEY` (de organización, según el inventario de
> `api/docs/roadmap.md § Monorepo migration`; antes este documento hablaba de
> `PROMOTE_TOKEN`). Que el secret exista y funcione es **No verificado** (sin
> acceso a la API de GitHub en este sync). Si falta, el paso 1 de "Los PRs y
> los merges" no ocurre solo y el merge del PR `revert/* -> dev` lo tendrá que
> hacer una persona una vez los checks requeridos estén en verde. Los nombres
> de esos checks cambiaron con el monorepo (ver "Los PRs y los merges").

## Resumen

| Nivel | Qué hace | Tiempo | Toca git |
|---|---|---|---|
| 1. Mitigación en el VPS | Vuelve a servir la imagen anterior | Minutos | No |
| 2. Rollback de `main` | Deshace el release malo con un revert que entra por `dev -> stg -> main` y redespliega | 45-60 min en el back, menos en el front (ver "Cuánto tarda") | Sí |
| 3. Después del rollback | Comprueba que nada reintroduce el release malo y vuelve a publicar lo revertido ya corregido | Siguiente ciclo | Sí |

El nivel 1 detiene el daño pero **no es permanente**: el siguiente push a
`main` vuelve a desplegar `HEAD` de `main` (CD construye su imagen y la
despliega por digest). El nivel 2 es lo que hace el rollback duradero.

**Antes de cualquier nivel, lee "Base de datos".** Revertir código no revierte
migraciones.

## Leyenda

- `LOCAL`: en tu máquina, dentro del clon del repo.
- `VPS`: por SSH en el servidor de Hostinger.
- `GITHUB`: en la UI de github.com.

Datos del VPS usados abajo (de `deploy/DEPLOYMENT.md` y `deploy/runner/terracore-deploy`
de `terracore-back`): host `77.37.49.224`, usuario `deploy` (`ssh deploy@77.37.49.224`).
El checkout de producción es `/opt/terracore/production` (rama `main`) y el de
staging `/opt/terracore/staging` (rama `stg`): `terracore-deploy` usa esas rutas
fijas y exporta `TERRACORE_REPO_PATH` o `TERRACORE_STG_REPO_PATH` con ellas al
script de deploy. Las variables de GitHub `TERRACORE_REPO_PATH` y
`TERRACORE_STG_REPO_PATH` ya no las lee ningún workflow (el inventario del
monorepo pide borrarlas). Compose en
`/opt/terracore/production/deploy/docker-compose.prod.yml` (proyecto
`terracore-prod`) y su archivo de entorno en `deploy/.env` (antes
`backend/.env`; cada script de deploy lo mueve una vez con `mv` en su primera
corrida, conservando dueño, modo y ACL). Staging: `deploy/docker-compose.stg.yml`
(proyecto `terracore-stg`) y `deploy/.env.stg`.

> Ningún workflow entra por SSH: los deploys corren en el runner
> `terracore-vps`, en el propio VPS.

---

## Paso 0: identificar el commit estable

Buscas el último commit de `main` que estuvo en producción y funcionaba.

### Commit estable y digests (`terracore-back`, monorepo)

`GITHUB`: Actions, workflow **CD** (`.github/workflows/cd.yml`, reemplaza a
`cd-staging.yml` y `cd-production.yml` del back y al `cd-production.yml` de
`terracore-front`), filtrar por branch `main`. La última ejecución con los
jobs `api / build, scan and push`, `web / build, scan and push` y
`Deploy to the VPS` en verde **antes** del release malo: su commit es el
estable. Una ejecución verde significa que `deploy/deploy.sh` pasó el health
check. El resumen de la ejecución muestra las dos imágenes,
`ghcr.io/lumina-w/terracore-api@sha256:...` y
`ghcr.io/lumina-w/terracore-web@sha256:...`, con el tag `main-<sha>`: esos
digests son los que usa el nivel 1. Las dos se construyen siempre juntas en la
misma corrida (una sin cambios sale de caché), así que un commit tiene un par
de digests. Si el push no tocó `api/`, `web/`, `ui/`, `deploy/`, la raíz del
workspace ni `cd.yml`, el job `changes` salta el resto y no hay imágenes de
ese commit.

Lo mismo desde `LOCAL`:

```bash
gh run list -R lumina-w/terracore-back -w "CD" -b main \
  --status success -L 10 --json headSha,createdAt,displayTitle \
  --jq '.[] | "\(.createdAt)  \(.headSha)  \(.displayTitle)"'
```

Otras formas de leer un digest:

- `LOCAL` (requiere `docker login ghcr.io` con acceso a los paquetes):
  ```bash
  docker buildx imagetools inspect ghcr.io/lumina-w/terracore-api:main-<sha>
  docker buildx imagetools inspect ghcr.io/lumina-w/terracore-web:main-<sha>
  # usa la línea "Digest: sha256:..."
  ```
- `VPS`: `docker images --digests ghcr.io/lumina-w/terracore-api` (y
  `terracore-web`) lista los digests ya descargados en el servidor.

Primer deploy con el monorepo: los digests guardados en `deploy/.env` son de
los paquetes viejos `terracore-back` y `terracore-front`, así que no hay
digest anterior en `terracore-api` ni `terracore-web`. Para revertir ese deploy,
`DEPLOYMENT.md` indica sacar el commit anterior y desplegar el digest viejo con
el script de ese commit.

Tags: solo existe `v0.1.0-backend-stable` (mayo 2026), demasiado viejo para un
rollback normal. `release.yml` crea ahora tags por componente (`api-vX.Y.Z`,
`web-vX.Y.Z`, `ui-vX.Y.Z`, `page-vX.Y.Z`, `docs-vX.Y.Z`) sobre los digests que
construyó CD en `stg`; en `dev` todavía no hay ninguno, así que el SHA de la
ejecución de CD sigue siendo la referencia real.

---

## Nivel 1: mitigación inmediata en el VPS (sin git)

### API y web

La imagen de la API (`web`, `scheduler`, `celery` y `celery-beat` corren la
misma, `ghcr.io/lumina-w/terracore-api@${BACK_IMAGE_TAG}` en
`deploy/docker-compose.prod.yml`) y la del front (servicio `front`,
`ghcr.io/lumina-w/terracore-web@${FRONT_IMAGE_TAG}`) las construye CD y el VPS
las descarga por digest; nada se construye en el VPS salvo `nginx`.
`deploy/.env` guarda en `BACK_IMAGE_TAG` y `FRONT_IMAGE_TAG` los digests que
sirven tráfico, así que volver atrás es desplegar los digests anteriores:

```bash
# VPS, como deploy
cd /opt/terracore/production
grep -E '^(BACK|FRONT)_IMAGE_TAG=' deploy/.env     # digests actuales, anótalos por si hay que volver
bash deploy/deploy.sh sha256:<digest api estable> web=sha256:<digest web estable>
bash deploy/deploy.sh web=sha256:<digest web estable>   # solo el front; la API queda en el digest guardado
```

`deploy/deploy.sh` con digests como argumento: descarga las imágenes con el
stack viejo todavía sirviendo (si falla la descarga, no toca nada), hace el
`pg_dump` previo, corre `migrate`, escribe los digests en `BACK_IMAGE_TAG` y
`FRONT_IMAGE_TAG` solo después de migrar, recrea `web`, `scheduler`, `celery`,
`celery-beat` y `front` (este solo si recibió `web=`), aplica y recarga
`nginx` y espera el health check. Antes de cambiar nada imprime el digest que
sirve tráfico (`serving now:`). Si un deploy falla el health check, imprime él
mismo el comando de vuelta (`cd <repo> && bash deploy/deploy.sh <digest
anterior>`, solo el de la API). Comprobar a mano:

```bash
# VPS
cd /opt/terracore/production
docker compose -f deploy/docker-compose.prod.yml exec -T nginx \
  wget -q -O - --header "Host: app.terracoreapp.co" http://127.0.0.1/api/v1/health/
```

El health check va dentro del contenedor `nginx` por su `:80`: desde el
2026-12-01 nginx ya no publica 80/443 (los tiene el edge compartido,
`/opt/shared-edge`), así que el `curl -k https://127.0.0.1/...` anterior ya no
llega a TerraCore.

Límites:

- Sin `DEPLOY_SHA`, `deploy/deploy.sh` hace `git reset --hard origin/main`: el
  checkout (configuración de nginx, compose, scripts) queda en el commit del
  release malo aunque las imágenes sean las estables. Si el release malo cambió
  esos archivos, la mitigación no los deshace.
- Los digests estables tienen que existir todavía en GHCR y el usuario `deploy`
  tiene que poder descargarlos (sin login el pull falla con
  `error from registry: unauthorized`). La retención de imágenes en GHCR **No
  verificado**.
- Sin digest anterior registrado ("nothing to roll back to"), o en el primer
  deploy con el monorepo (ver Paso 0), ve al nivel 2 o sigue la indicación de
  `DEPLOYMENT.md` para ese primer deploy.
- Si el release malo aplicó migraciones, la imagen vieja corre contra el
  esquema nuevo. Ver "Base de datos".
- El front es una PWA (`vite-plugin-pwa`): los navegadores que ya tienen el
  service worker del release malo pueden tardar en tomar la versión vieja
  hasta que el SW se actualice o el usuario recargue.
- El siguiente push a `main` que cambie `api/`, `web/`, `ui/`, `deploy/` o la
  raíz del workspace vuelve a desplegar las dos imágenes de `HEAD` de `main`.

> Ya no existen: el deploy separado del front (`deploy-on-dispatch.yml`,
> "Deploy on Front Image Update", el evento `repository_dispatch`
> `front-image-updated`, borrados en back `ca4ce99f`), ni lo que este nivel
> decía antes de eso (`terracore-web:previous`, `tag_rollback_image` en
> `ops/deploy-lib.sh`, `ALLOW_NO_ROLLBACK=1`). El usuario del runner
> (`gh-runner`) ya no edita los archivos de entorno ni habla con GHCR.

---

## Nivel 2: rollback de `main` en git

Objetivo: un commit nuevo que deshace los cambios del release malo y llega a
`main` por el flujo normal `dev -> stg -> main`. No se reescribe historia.

> **No hay atajo de emergencia.** Desde el 2026-09-18, `dev`, `stg` y `main`
> tienen branch protection en los repos, con `enforce_admins` activo:
> nadie, tampoco un admin, puede empujar directo ni mergear un PR con un check
> requerido en rojo. Un PR `revert/* -> main` falla `validate-pr-base` (con
> base `main` solo acepta head `stg`, o una rama cuyo árbol sea idéntico a
> `stg` según `git diff --quiet`, excepción pensada solo para resolver
> conflictos de promoción; un revert real nunca la cumple) y queda bloqueado
> igual que cualquier otro PR. La decisión es: siempre `dev -> stg -> main`,
> sin excepción. Ese es el único camino.

### Por qué no `git push --force`

- Rompe la historia compartida: `stg` y `dev` siguen teniendo los commits
  malos y el siguiente `stg -> main` los reintroduce en silencio.
- Los hooks locales bloquean cualquier push o merge directo a `main`, sin
  excepción.
- `main` tiene branch protection con force push y borrado bloqueados y
  `enforce_admins` activo (verificado 2026-09-18): GitHub rechaza el force
  push aunque lo intente un admin.

### Qué implica pasar por `dev -> stg -> main`

- **El revert se construye sobre `dev`, no sobre `main`.** No sirve dejar el
  árbol igual al de `STABLE`: sobre `dev` eso borraría todo lo que `dev` tiene
  y `main` no. Se aplica solo el cambio inverso al release malo.
- **Cada promoción arrastra lo pendiente.** `dev -> stg` lleva todo lo que
  haya en `dev`, y `stg -> main` todo lo que haya en `stg`. Si hay trabajo sin
  liberar en cualquiera de las dos, llega a producción junto con el rollback.
  Revísalo antes (ver "Comandos"). Si no se puede liberar, sácalo de `dev` con
  su propio revert por PR, o quédate en el nivel 1 hasta que se pueda.
- **Producción sigue con el release malo** durante todo el camino, salvo que
  hayas aplicado el nivel 1. Aplícalo primero siempre que puedas.

### Cuánto tarda

Duraciones medidas en ejecuciones reales del 2026-09-18. Solo cuentan
máquina: súmale el tiempo de revisar y mergear cada PR a mano.

| Paso | Backend | Frontend |
|---|---|---|
| Hook `pre-push` local al publicar la rama `revert/*` | 3-5 min (suite completa) | 2-3 min (format, lint, test, build) |
| CI del PR `revert/* -> dev` | ~7 min | ~2 min |
| CI del PR `dev -> stg` | ~7 min | ~2 min |
| CI del PR `stg -> main` | ~7 min | ~2 min |
| `cd-production.yml` tras el merge a `main` | ~8 min (medido con el CD anterior, `pytest` + deploy por SSH; con el de `dev`, imagen + Trivy + deploy por digest, **No verificado**) | ~3 min, más el deploy por `repository_dispatch` en el back |
| **Total de máquina** | **~35 min** | **~15 min** |

Las medidas son de antes del monorepo, con dos repos. Hoy hay un solo PR por
etapa y un solo `ci.yml` que corre por componente cambiado y termina en `gate`,
y un solo `cd.yml` que construye las dos imágenes y despliega; sus duraciones
**No verificado**. El repo ya no trae hook `pre-push`: `lefthook.yml` solo
tiene `pre-commit` (formatea con black los `.py` de `api/`) y `commit-msg`
(commitlint); los hooks globales de la máquina de quien opera **No verificado**.

Cuenta con **45-60 min** de punta a punta (estimación con las medidas de
arriba), frente a los 15-30 min que asumía un PR directo a `main`. Si `dev` recibió otro merge
mientras tanto, el PR a `dev` pide ponerse al día (ver abajo), y eso añade
otra ronda de CI.

### Comandos

Un solo repo para API y web (el revert puede tocar `api/`, `web/` y `deploy/`
a la vez).

```bash
# LOCAL
cd ~/Projects/luminaw/products/terracore/terracore-back     # ruta local No verificado
git status --porcelain                              # debe salir vacío
git fetch --all --prune --tags

STABLE=<sha del paso 0>
BAD=$(git rev-parse origin/main)                    # lo que está en producción
git cat-file -t "$STABLE"                           # debe decir: commit
git log --oneline "$STABLE".."$BAD"                 # lo que se va a deshacer

# Qué más viaja a producción con el rollback. Se compara contenido, no
# commits, porque dev, stg y main tienen historia disjunta.
git diff --stat origin/main origin/stg
git diff --stat origin/stg origin/dev

git switch -c "revert/rollback-main-$(date +%Y%m%d)" origin/dev
git diff --binary "$BAD" "$STABLE" | git apply --index --3way
git diff --cached --stat                            # revisar; resolver conflictos si los hay
git commit -m "revert: roll main back to ${STABLE:0:7}" \
  -m "Undoes the changes between ${STABLE} and ${BAD} (broken release). Promoted dev -> stg -> main like any other change."

git push -u origin HEAD
gh pr create --base dev \
  --title "revert: roll main back to ${STABLE:0:7}" \
  --body "Emergency rollback of main to ${STABLE}. Manual procedure (rollback-main doc of Lumina OS). Must be promoted dev -> stg -> main."
```

`git diff "$BAD" "$STABLE" | git apply --3way` aplica sobre `dev` solo el
cambio inverso al release malo, incluidos archivos creados o borrados, y
funciona aunque el rango contenga merges (a diferencia de `git revert`, que
con merges necesita `-m` commit por commit). Si `dev` tocó los mismos
archivos después, `--3way` deja los conflictos marcados en el árbol:
resuélvelos a mano, `git add` y sigue con el commit.

Si `STABLE` es anterior al monorepo (`backend/` en vez de `api/`, sin `web/`),
este diff deshace toda la reestructuración y no se aplica limpio sobre un `dev`
monorepo: no lo uses así. En ese caso quédate en el nivel 1 y corrige hacia
adelante, o revierte solo los commits del release malo.

### Los PRs y los merges

Son tres PRs, en este orden:

1. **`revert/* -> dev`.** Se mergea **solo** por `automerge-dev.yml` (merge commit, nunca squash)
   cuando los checks requeridos están en verde y la rama está al día; nadie
   lo mergea a mano. Si alguien mergeó a `dev` mientras tanto, trae
   `origin/dev` a la rama `revert/*`, vuelve a hacer push y espera otra ronda
   de CI. `automerge-dev.yml` es hoy un llamador de
   `lumina-w/engineering-standards/.github/workflows/automerge-dev.yml`
   (`@v3.1.3`) y arma el merge como la App `lumina-w-automerge`: si su llave
   falta, el job falla y el PR queda abierto (ver el bloqueo al inicio del
   documento).
2. **`dev -> stg`.** `promote-dev-to-stg.yml` lo abre y mergea solo a las
   10:00 UTC (05:00 COT). En una emergencia no esperes: abre el PR
   `dev -> stg` a mano y lo mergea **una persona** desde la UI (`GITHUB`).
   Al mergear, `cd.yml` despliega a staging (`terracore-deploy stg`).
3. **`stg -> main`.** Lo mergea siempre **una persona** desde la UI, nunca
   una sesión de Claude. Al mergear, `cd.yml` despliega a producción
   (ver "Qué pasa en el VPS").

Los tres exigen en verde los mismos checks requeridos. Según `CLAUDE.md` del
back, el check de `ci.yml` que hay que requerir es `gate` (necesita `changes`,
`api / lint and tests`, `api / production image`, `web / verify`,
`web / production image`, `ui / verify`, `page / verify`, `docs / verify`,
`workspace / audit`, `deploy / scripts` y `gitleaks / Secret scan (gitleaks)`;
un job saltado porque su carpeta no cambió pasa), junto a
`validate-base / PR base must follow dev -> stg -> main`. Pero la lista
requerida todavía nombra los checks del llamador viejo (`ci / Lint & test
(pytest)`, `ci / Docker build (backend)`, `ci / gate`), que ya no existen, y la
dueña la cambia a `gate` al abrir el PR del monorepo: si ese cambio ya se hizo
en `dev`, `stg` y `main` es **No verificado** (configuración de GitHub). Con
los nombres viejos ningún PR se puede mergear. Con `enforce_admins` no se
pueden saltar. Los informativos (CodeQL, bandit, pip-audit, Claude Code Review)
no bloquean.

> Desde el 2026-09-25, `commit-lint.yml`, `pr-title.yml`, `validate-pr-base.yml`,
> `promote-dev-to-stg.yml`, el job de gitleaks de `ci.yml`/`security.yml` y
> CodeQL pasaron a ser llamadores delgados de workflows compartidos (entonces
> `lumina-w/agents/.github/workflows/*@v4`; en `dev`, de
> `lumina-w/engineering-standards/.github/workflows/*`, `@v3.1.3` en el back;
> `terracore-front` y `terracore-page`, que el monorepo reemplaza, siguen en
> `@v1.15.8`).
> El nombre de check que reporta GitHub cambió a `"<job llamador> / <nombre del
> job>"` (por ejemplo `gitleaks / Secret scan (gitleaks)`). Si branch protection
> todavía apunta a los nombres viejos, el check requerido nunca se satisface y
> el PR queda bloqueado aunque el job pase; confírmalo antes de depender de
> este flujo en una emergencia. Desde el 2026-12-01 (back #299, front #267)
> los workflows de la app corren en runners alojados por GitHub; el runner de
> los jobs compartidos se elige en `lumina-w/engineering-standards` (**No
> verificado**). El job `deploy` de `cd.yml` no usa SSH: corre en el
> runner `terracore-vps` (ver "Qué pasa en el VPS").

Si un check requerido falla por algo ajeno al revert (un test intermitente,
un fallo de infraestructura), la única salida es re-ejecutarlo o arreglarlo.

### Qué pasa en el VPS

Al mergear el PR `stg -> main`, el push a `main` dispara solo el deploy:

- (en `dev`; en `main` **No verificado**) `cd.yml` construye las dos imágenes
  (`main-<sha>`) en runners de GitHub: `api / build, scan and push` y
  `web / build, scan and push` (este último ligado al Environment
  `production`, porque el bundle lleva los cuatro secrets `VITE_*`). Cada una
  se escanea con Trivy (CRITICAL con parche bloquea) y se sube a GHCR. Luego el
  job `Deploy to the VPS` corre en el runner `terracore-vps` (en el VPS) y solo
  ejecuta
  `sudo -n -u deploy /usr/local/sbin/terracore-deploy prod <sha> <digest api> <digest web>`
  (`deploy/runner/terracore-deploy`, permitido por `deploy/runner/sudoers`).
  Ese script se niega si el commit no está en `origin/main`, deja
  `/opt/terracore/production` en ese commit y corre
  `deploy/deploy.sh <digest api> web=<digest web>`: descarga las imágenes,
  **hace un `pg_dump` antes de migrar** (salvo `SKIP_PRE_MIGRATION_BACKUP=1`),
  corre `migrate`, guarda los digests en `BACK_IMAGE_TAG` y `FRONT_IMAGE_TAG`,
  recrea `web`, `scheduler`, `celery`, `celery-beat` y `front`, aplica y
  recarga `nginx` y comprueba `/api/v1/health/` dentro de nginx.
- No hay deploy separado del front: `deploy-on-dispatch.yml` y el
  `repository_dispatch` se borraron. El entry point instalado en el VPS tiene
  que ser el del monorepo (cuatro argumentos); el anterior llama a scripts en
  la raíz que ya no existen y falla antes de tocar el stack (paso único de la
  dueña, **No verificado**).

Sin GitHub Actions no se puede mergear ningún PR, porque los checks
requeridos nunca llegan a reportar: en ese caso la única opción es el nivel 1.
El equivalente manual de abajo solo sirve si el merge a `main` ya ocurrió y el
deploy de Actions no corrió o falló. Si `main` todavía no tiene el revert,
esto vuelve a desplegar el release malo.

Equivalente manual (necesita los digests de las imágenes del commit de
`main`, que publican los jobs de imagen de CD; sin argumento,
`deploy/deploy.sh` vuelve a desplegar el digest que ya está en
`BACK_IMAGE_TAG` y deja el front como está):

```bash
# VPS, como deploy
cd /opt/terracore/production
bash deploy/deploy.sh sha256:<digest api de main> web=sha256:<digest web de main>
```

Nada se construye en el VPS (salvo nginx): sin Actions, la única opción es el
nivel 1 con digests que ya existan en GHCR.

Verificación en ambos casos:

```bash
# VPS
cd /opt/terracore/production && git log --oneline -1   # debe ser el merge del PR stg -> main
grep -E '^(BACK|FRONT)_IMAGE_TAG=' deploy/.env
docker compose -f deploy/docker-compose.prod.yml exec -T nginx \
  wget -q -O - --header "Host: app.terracoreapp.co" http://127.0.0.1/api/v1/health/
docker inspect --format '{{.Config.Image}}' terracore-front
```

Y que el revert quedó completo en `main`:

```bash
# LOCAL
git fetch origin
git diff --stat "$STABLE" origin/main -- $(git diff --name-only "$STABLE" "$BAD")
```

Debe salir vacío, salvo cambios de `dev` o `stg` en esos mismos archivos que
viajaron con el rollback (los viste en "Comandos").

---

## Nivel 3: después del rollback

1. **No hay que propagar el revert.** Ya está en `dev` y en `stg`, porque
   entró por ahí en el nivel 2. Un PR `main -> dev` tampoco serviría: `dev`
   exige que la rama esté al día, y poner `main` al día con `dev` requeriría
   un push directo a `main`, que la protección bloquea. Lo que sí hay que
   comprobar es que nada de lo mergeado a `dev` durante el rollback vuelva a
   traer los archivos revertidos:

   ```bash
   # LOCAL
   git fetch origin
   git diff --stat "$STABLE" origin/dev -- $(git diff --name-only "$STABLE" "$BAD")
   ```

   Debe salir vacío, o mostrar solo cambios intencionados en esos archivos.
2. **Para volver a publicar el cambio revertido** una vez corregido: en una
   rama desde `dev`, `git revert <sha del commit de revert>` (el commit
   `revert: roll main back to ...` que entró a `dev` en el nivel 2) y encima
   la corrección. Luego sigue el flujo normal `dev -> stg -> main`. Sin ese
   revert del revert, git considera esos cambios ya "descartados" y no
   vuelven.
3. Dejar registro del incidente: qué se revirtió, el `STABLE` usado y si hubo
   operaciones de base de datos.

---

## Base de datos

> **Un rollback de código no revierte migraciones.** `deploy.sh` solo migra
> hacia adelante. Si el release malo aplicó migraciones, el código viejo
> queda corriendo contra el esquema nuevo.

### 1. ¿El release malo trajo migraciones?

```bash
# LOCAL, en terracore-back
git diff --name-only --diff-filter=A "$STABLE" origin/main -- 'api/**/migrations/*.py'
```

Si `main` o `STABLE` son anteriores al monorepo, las migraciones están en
`backend/**/migrations/` y el diff por ruta no las empareja: compara por
nombre de archivo.

- **Nada:** el rollback de código es seguro respecto al esquema.
- **Solo aditivas** (tablas nuevas, columnas nullable o con default): el
  código viejo suele tolerarlas. Se puede dejar el esquema como está.
- **Cualquier otra cosa** (columnas `NOT NULL` sin default, renames, borrados,
  cambios de tipo, `RunPython`): hay que decidir antes del rollback de código.

> **Ojo con "con default".** Django no deja el default en la base: una columna
> nueva `NOT NULL` con `default=` en el modelo queda sin default en Postgres
> (salvo `db_default`, que estas migraciones no usan), así que el código viejo
> falla al insertar filas en esa tabla. Las migraciones de `dev` que aún no
> constan en `main` (ver `data-model`) agregan muchas así: entre otras
> `accounts` `0028_user_created_at` y `0029_user_notes`; `animals` `0013`,
> `0014`, `0016` (`sex`), `0018` y `0020_animal_age`; `crops` `0004` y `0006`;
> `finance` `0008_semilla_money_records`, `0011_purchase_created_at` y
> `0012_lossrecord_notes`; `health` `0014`, `0015_health_events` y `0019`;
> `inventory` `0015`, `0016`, `0019`, `0021_tool_created_at` y
> `0023_supply_and_tool_sales`; `notifications` `0009` y `0010`; `production`
> `0011` a `0013`. Tras promoverlas, un nivel 1 a una imagen anterior a ellas
> deja de poder crear animales, cultivos, insumos, lotes, eventos de salud,
> compras, pérdidas, herramientas o notificaciones hasta deshacerlas o
> corregir hacia adelante.
>
> **Rellenos que deshacer no devuelve.** Todas tienen reversa, pero varias
> con `RunPython.noop`: deshacerlas quita el esquema y no restaura los datos que
> reescribieron. `inventory` `0020_tool_tenant_code_live_uniq` renombra códigos
> de herramienta duplicados (sufijos `-2`, `-3`); `finance`
> `0012_worker_profile_per_user` (no atómica) deja un solo trabajador por
> usuario, quita el usuario a los demás y crea o actualiza uno por cada
> usuario; `core` `0014_tenant_trial_has_end_date` fecha las pruebas abiertas;
> `finance` `0009_paid_purchases_payment` crea pagos; `animals` `0017` y
> `0020`, `health` `0015`, `inventory` `0022_toolmaintenance` y `production`
> `0012` rellenan datos. `crops` `0005` y `0007` sí tienen reversa con datos.

### 2. Deshacer migraciones (antes de revertir el código)

Tiene que correrse **mientras `web` todavía tiene el código nuevo**, porque es
el único que contiene los archivos de esas migraciones. Después del rollback
de código ya no existen en el contenedor.

```bash
# VPS
cd /opt/terracore/production
bash deploy/ops/backup-pg.sh                            # dump fresco primero
docker compose -f deploy/docker-compose.prod.yml exec web python manage.py showmigrations <app>
docker compose -f deploy/docker-compose.prod.yml exec web \
  python manage.py migrate <app> <última migración presente en STABLE>
```

No todas se pueden deshacer: `RunPython` sin `reverse_code` falla, y deshacer
un `AddField` borra los datos que ya se escribieron en esa columna.

### 3. Último recurso: restaurar el dump previo al deploy

`deploy/deploy.sh` hace un `pg_dump` justo antes de migrar (`deploy/ops/backup-pg.sh`), en
`/opt/backups/terracore/postgres/daily/terracore_<YYYYMMDD_HHMMSS>.sql.gz`. El del
deploy malo es el de timestamp inmediatamente anterior a ese deploy.

```bash
# VPS
cd /opt/terracore/production
ls -lt /opt/backups/terracore/postgres/daily/ | head
./deploy/ops/restore-pg.sh /opt/backups/terracore/postgres/daily/terracore_<timestamp>.sql.gz
```

- `restore-pg.sh` pide confirmación y **borra y recrea** la base: se pierde
  todo lo escrito desde ese dump (pagos de Wompi, registros de usuarios).
- La retención diaria es de 7 días. Pasado eso el dump previo al deploy puede
  ya no existir.
- Según `DEPLOYMENT.md`, nunca se ha verificado una restauración en este
  servidor, y los backups solo viven en el disco del VPS (el offsite está
  desactivado por defecto, `BACKUP_OFFSITE_ENABLED=false` en `deploy/ops/backup-all.sh`).
- `deploy/deploy.sh` reinstala el cron de backups si su línea todavía apunta a
  `ops/` en la raíz (`deploy/ops/install-cron.sh`).

### Staging

El revert pasa por `stg` antes de llegar a `main` (nivel 2), y al mergear
`dev -> stg`, `cd.yml` despliega staging con `deploy/deploy-stg.sh`. Staging
tiene su propia base (`terracore-stg-db`) y se aplica lo mismo que arriba: su
deploy solo migra hacia adelante, así que el revert de código no deshace las
migraciones que el release malo ya aplicó ahí.

- Si hay que deshacerlas, hazlo **antes de mergear `dev -> stg`**, mientras
  `terracore-stg-web` todavía tiene el código nuevo:

  ```bash
  # VPS
  cd /opt/terracore/staging       # checkout fijo de terracore-deploy stg
  docker compose --env-file deploy/.env.stg -f deploy/docker-compose.stg.yml exec web python manage.py showmigrations <app>
  docker compose --env-file deploy/.env.stg -f deploy/docker-compose.stg.yml exec web \
    python manage.py migrate <app> <última migración presente en STABLE>
  ```

- Staging no tiene dump previo al deploy: `deploy/deploy-stg.sh` no hace backup y
  `deploy/ops/backup-pg.sh` está fijado a la base de producción. No hay un "último
  recurso" equivalente. Sus datos se consideran desechables: si el esquema
  queda inservible, se recrea la base.

### Frontend: IndexedDB

El front guarda datos offline en IndexedDB con Dexie (`web/src/lib/db.ts`, en
`dev` `version(9)`; las versiones 8 y 9 piden un pull completo al subir). Si el release malo subió esa versión, volver a código con una
versión menor hace que Dexie falle al abrir la base en los navegadores que ya
la actualizaron (`VersionError`), y el outbox de cambios sin sincronizar queda
inaccesible. Antes de revertir el front, revisa:

```bash
# LOCAL, en terracore-back (monorepo); antes del monorepo era src/lib/db.ts de terracore-front
git diff "$STABLE" origin/main -- web/src/lib/db.ts
```

Si la versión cambió, no hagas rollback de código del front: corrige hacia
adelante.

---
*Sincronizado: 2026-12-13 | Commits revisados: terracore-back 394284c, terracore-front 8140a92, terracore-page f72a3b3*
