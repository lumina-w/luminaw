# syntax=docker/dockerfile:1
# luminaw ui image: the component library and its Storybook. Built with the
# repository root as context (docker build --file ui/Dockerfile .), because ui
# installs from the root lockfile; ui/Dockerfile.dockerignore keeps the other
# components out.
# Stages (container dependencies standard, engineering-standards):
#   deps     pnpm install from pnpm-lock.yaml, nothing else
#   dev      deps plus Chromium and the source; Storybook (6006), the checks and
#            the tests, and the only place visual baselines are made and compared
#   build    the package (dist/) and the static Storybook (storybook-static/)
#   runtime  nginx on 8080 serving the built Storybook; the default target
# Dependencies install only here, when the image is built: a source change
# reuses the dependency layer, only a manifest or lockfile change reinstalls.
#
# NODE_VERSION comes from .nvmrc (Compose and CI pass it). The base image is
# pinned by digest; the deps stage fails when it does not match .nvmrc, so a
# version bump also needs a new digest.
ARG NODE_VERSION

FROM node:${NODE_VERSION}-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS deps
ARG NODE_VERSION
RUN node -e 'const [v, want] = [process.versions.node, process.argv[1]]; if (v !== want && !v.startsWith(want + ".")) { console.error(`node image is ${v}, .nvmrc is ${want}`); process.exit(1) }' "${NODE_VERSION:?NODE_VERSION build argument is required}"
ENV COREPACK_HOME=/opt/corepack
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY ui/package.json ./ui/
RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @luminaw/ui...

FROM deps AS dev
# Chromium with its system libraries, at the version the lockfile pins for
# Playwright: the accessibility, interaction and visual suites run here, so a
# screenshot renders the same on a workstation and in CI. The browser downloads
# into a build cache and is copied into the image, so a dependency change that
# rebuilds this layer does not download it again.
ENV PLAYWRIGHT_BROWSERS_PATH=/opt/playwright
RUN --mount=type=cache,target=/var/cache/playwright \
    apt-get update \
    && apt-get install --yes --no-install-recommends git ca-certificates \
    && PLAYWRIGHT_BROWSERS_PATH=/var/cache/playwright pnpm --filter @luminaw/ui exec playwright install --with-deps chromium \
    && cp --recursive /var/cache/playwright /opt/playwright \
    && rm -rf /var/lib/apt/lists/*
COPY ui ./ui
WORKDIR /app/ui
EXPOSE 6006
CMD ["pnpm", "exec", "storybook", "dev", "--port", "6006", "--host", "0.0.0.0", "--no-open"]

FROM deps AS build
COPY ui ./ui
RUN pnpm --filter @luminaw/ui run build && pnpm --filter @luminaw/ui run storybook:build

FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e AS runtime
# The pinned base can lag behind Alpine security fixes; upgrading its packages
# keeps the image clear of fixed CVEs. The base runs as UID 101, restored after.
USER root
RUN apk upgrade --no-cache
USER 101
COPY --chmod=0644 ui/deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/ui/storybook-static /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]
