# MEAYAR docs — build the design system and its documentation, then serve it as static files.
#
#   docker compose up            (see docker-compose.yml and example.env)
#   docker build -t meayar-docs .
#
# Stage 1 builds with Node + pnpm. Stage 2 is nginx only: no Node, no source, runs as a non-root user.

ARG NODE_VERSION=22
# "stable" follows the patched nginx stable line; pin e.g. 1.28 for fully repeatable builds
ARG NGINX_VERSION=stable

# ---------------------------------------------------------------------------
# 1) Build
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-bookworm-slim AS build

# Which docs to build: auto | storybook | site
#   storybook → Storybook (pnpm build-storybook → storybook-static/)
#   site      → the docs website in apps/docs (→ apps/docs/dist/)
#   auto      → "site" if apps/docs is a workspace package, otherwise "storybook"
ARG DOCS_TARGET=auto

ENV CI=true \
    PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    STORYBOOK_DISABLE_TELEMETRY=1
# pnpm version comes from "packageManager" in package.json, so it is set in one place only
RUN corepack enable

WORKDIR /repo

# Download every dependency from the lockfile only, so this layer stays cached
# until pnpm-lock.yaml changes (source edits don't re-download packages).
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch --store-dir /pnpm/store

COPY . .
RUN pnpm install --recursive --offline --frozen-lockfile --store-dir /pnpm/store

# Tokens first (the components and the docs read packages/tokens/dist), then the library, then the docs.
RUN set -eu; \
    target="$DOCS_TARGET"; \
    if [ "$target" = "auto" ]; then \
      if pnpm --filter ./apps/docs --fail-if-no-match exec true >/dev/null 2>&1; then target=site; else target=storybook; fi; \
    fi; \
    case "$target" in \
      site|storybook) echo "Building docs target: $target" ;; \
      *) echo "DOCS_TARGET must be auto, storybook or site (got: $target)" >&2; exit 1 ;; \
    esac; \
    pnpm run build; \
    if [ "$target" = site ]; then \
      pnpm --filter ./apps/docs --fail-if-no-match run build && cp -r apps/docs/dist /out; \
    else \
      pnpm run build-storybook && cp -r storybook-static /out; \
    fi; \
    test -f /out/index.html

# ---------------------------------------------------------------------------
# 2) Serve
# ---------------------------------------------------------------------------
FROM nginxinc/nginx-unprivileged:${NGINX_VERSION}-alpine AS runtime

LABEL org.opencontainers.image.title="MEAYAR docs" \
      org.opencontainers.image.description="MEAYAR design system documentation (static site served by nginx)"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out /usr/share/nginx/html

# The image already runs as the unprivileged "nginx" user (uid 101) and listens on 8080.
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]
