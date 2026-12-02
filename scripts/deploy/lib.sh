#!/usr/bin/env bash
# Shared helpers for deploy.sh and redeploy.sh. Not meant to be run directly.
#
# Layout on the server:
#   <repo>                                 the git clone (this repository)
#   /var/www/meayar/releases/<timestamp>/  one folder per build of the docs site
#   /var/www/meayar/current                symlink to the live release (nginx serves this)
#   /etc/nginx/sites-available/meayar      nginx site (symlinked into sites-enabled)
#   /etc/meayar/deploy.env                 settings saved by deploy.sh, reused by redeploy.sh

set -Eeuo pipefail

# ---------------------------------------------------------------------------
# Defaults (override with environment variables, or edit /etc/meayar/deploy.env)
# ---------------------------------------------------------------------------
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CONFIG_FILE="${CONFIG_FILE:-/etc/meayar/deploy.env}"
APP_NAME="${APP_NAME:-meayar}"
WEB_ROOT="${WEB_ROOT:-/var/www/meayar}"
KEEP_RELEASES="${KEEP_RELEASES:-5}"
NODE_MAJOR="${NODE_MAJOR:-22}"
GIT_BRANCH="${GIT_BRANCH:-main}"
RUN_TESTS="${RUN_TESTS:-1}"
NGINX_SITE="/etc/nginx/sites-available/${APP_NAME}"
NGINX_SITE_LINK="/etc/nginx/sites-enabled/${APP_NAME}"
LOCK_FILE="/run/lock/${APP_NAME}-deploy.lock"

# ---------------------------------------------------------------------------
# Output
# ---------------------------------------------------------------------------
if [[ -t 1 ]]; then
  C_BLUE=$'\e[1;34m'; C_GREEN=$'\e[1;32m'; C_YELLOW=$'\e[1;33m'; C_RED=$'\e[1;31m'; C_OFF=$'\e[0m'
else
  C_BLUE=""; C_GREEN=""; C_YELLOW=""; C_RED=""; C_OFF=""
fi
step() { printf '\n%s==> %s%s\n' "$C_BLUE" "$*" "$C_OFF"; }
ok()   { printf '%s  ✓ %s%s\n' "$C_GREEN" "$*" "$C_OFF"; }
warn() { printf '%s  ! %s%s\n' "$C_YELLOW" "$*" "$C_OFF" >&2; }
die()  { printf '%s  ✗ %s%s\n' "$C_RED" "$*" "$C_OFF" >&2; exit 1; }

on_error() {
  local code=$? line=${BASH_LINENO[0]:-?}
  local note="The live site was not changed."
  [[ "${PUBLISHED:-0}" == "1" ]] && note="The new build is already live; check the site, or undo with: sudo ./redeploy.sh --rollback"
  printf '%s  ✗ Failed (exit %s) near line %s of %s. %s%s\n' \
    "$C_RED" "$code" "$line" "${BASH_SOURCE[1]:-script}" "$note" "$C_OFF" >&2
  exit "$code"
}
trap on_error ERR

require_root() {
  [[ $EUID -eq 0 ]] || die "Run as root: sudo $0 $*"
}

# Only one deploy at a time.
take_lock() {
  mkdir -p "$(dirname "$LOCK_FILE")"
  exec 9>"$LOCK_FILE"
  flock -n 9 || die "Another deploy is already running (lock: $LOCK_FILE)."
}

load_config() {
  if [[ -f "$CONFIG_FILE" ]]; then
    # shellcheck disable=SC1090
    source "$CONFIG_FILE"
  fi
}

save_config() {
  mkdir -p "$(dirname "$CONFIG_FILE")"
  umask 022
  cat >"$CONFIG_FILE" <<EOF
# Written by deploy.sh on $(date -u +%Y-%m-%dT%H:%M:%SZ). redeploy.sh reads this file.
DOMAIN="${DOMAIN}"
SERVER_NAMES="${SERVER_NAMES}"
WEB_ROOT="${WEB_ROOT}"
GIT_BRANCH="${GIT_BRANCH}"
KEEP_RELEASES="${KEEP_RELEASES}"
NODE_MAJOR="${NODE_MAJOR}"
ORIGIN_CERT="${ORIGIN_CERT}"
ORIGIN_KEY="${ORIGIN_KEY}"
EOF
  ok "Settings saved to $CONFIG_FILE"
}

# ---------------------------------------------------------------------------
# System packages, Node.js, pnpm
# ---------------------------------------------------------------------------
install_system_packages() {
  step "Installing system packages (nginx, git, curl)"
  command -v apt-get >/dev/null || die "This script supports Debian/Ubuntu (apt-get) only."
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -qq
  apt-get install -y -qq nginx git curl ca-certificates gnupg >/dev/null
  ok "nginx $(nginx -v 2>&1 | sed 's#.*/##'), git $(git --version | awk '{print $3}')"
}

node_ok() {
  # Vite 7 needs Node ^20.19 or >=22.12
  command -v node >/dev/null || return 1
  node -e '
    const [ma, mi] = process.versions.node.split(".").map(Number);
    process.exit((ma === 20 && mi >= 19) || (ma === 22 && mi >= 12) || ma >= 23 ? 0 : 1);
  '
}

install_node() {
  step "Checking Node.js"
  if node_ok; then
    ok "Node $(node -v) already installed"
  else
    [[ -n "$(command -v node || true)" ]] && warn "Node $(node -v) is too old for this project; installing Node ${NODE_MAJOR}."
    curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash - >/dev/null
    apt-get install -y -qq nodejs >/dev/null
    node_ok || die "Node $(node -v) is still too old after install."
    ok "Installed Node $(node -v)"
  fi

  # pnpm: the exact version comes from "packageManager" in package.json, via corepack.
  if ! command -v corepack >/dev/null; then
    npm install -g --silent corepack
  fi
  export COREPACK_ENABLE_DOWNLOAD_PROMPT=0
  corepack enable
  (cd "$REPO_DIR" && ok "pnpm $(pnpm --version)")
}

# ---------------------------------------------------------------------------
# Build and release
# ---------------------------------------------------------------------------
build_site() {
  step "Installing dependencies"
  cd "$REPO_DIR"
  export CI=true COREPACK_ENABLE_DOWNLOAD_PROMPT=0
  pnpm install --frozen-lockfile
  ok "Dependencies installed"

  step "Building tokens and the React library"
  pnpm run build >/dev/null
  ok "packages/tokens and packages/react built"

  if [[ "$RUN_TESTS" == "1" ]]; then
    step "Running tests (set RUN_TESTS=0 to skip)"
    pnpm test >/dev/null 2>&1 || { pnpm test || true; die "Tests failed, nothing was deployed."; }
    ok "All tests passed"
  fi

  step "Building the docs site"
  rm -rf apps/docs/dist
  pnpm --filter @meayar/docs run build >/dev/null
  [[ -f apps/docs/dist/index.html ]] || die "Build finished but apps/docs/dist/index.html is missing."
  ok "apps/docs/dist ready ($(du -sh apps/docs/dist | cut -f1))"
}

# Copies the build into a new release folder, then switches the "current" symlink in one step,
# so visitors never see a half-copied site.
publish_release() {
  step "Publishing the new release"
  local stamp release commit
  stamp="$(date +%Y%m%d-%H%M%S)"
  release="${WEB_ROOT}/releases/${stamp}"
  commit="$(git -C "$REPO_DIR" rev-parse --short HEAD 2>/dev/null || echo unknown)"

  mkdir -p "${WEB_ROOT}/releases"
  cp -a "${REPO_DIR}/apps/docs/dist" "$release"
  printf '%s\n' "$commit" >"${release}/.commit"
  chown -R root:root "$release"
  find "$release" -type d -exec chmod 755 {} +
  find "$release" -type f -exec chmod 644 {} +

  ln -sfn "$release" "${WEB_ROOT}/current.tmp"
  mv -Tf "${WEB_ROOT}/current.tmp" "${WEB_ROOT}/current"
  PUBLISHED=1
  ok "Live: ${release} (commit ${commit})"

  prune_releases
}

# Release folders are named by time (YYYYmmdd-HHMMSS), so name order is age order.
releases_newest_first() {
  local d
  for d in "${WEB_ROOT}"/releases/*/; do
    [[ -d "$d" ]] && printf '%s\n' "${d%/}"
  done | sort -r
}

prune_releases() {
  local live old
  live="$(readlink -f "${WEB_ROOT}/current")"
  mapfile -t old < <(releases_newest_first | tail -n +"$((KEEP_RELEASES + 1))")
  for dir in "${old[@]}"; do
    [[ "$(readlink -f "$dir")" == "$live" ]] && continue
    rm -rf -- "$dir"
  done
  ok "Keeping the last ${KEEP_RELEASES} releases"
}

# ---------------------------------------------------------------------------
# nginx
# ---------------------------------------------------------------------------
cloudflare_ranges() {
  # Cloudflare's published ranges, so nginx logs and sees the visitor's real IP.
  # Falls back to a built-in copy if the download fails.
  local v4 v6 cidr='^[0-9a-fA-F:.]+/[0-9]+$'
  v4="$(curl -fsS --max-time 10 https://www.cloudflare.com/ips-v4 2>/dev/null || true)"
  v6="$(curl -fsS --max-time 10 https://www.cloudflare.com/ips-v6 2>/dev/null || true)"
  if ! grep -Eq "$cidr" <<<"$v4" || ! grep -Eq "$cidr" <<<"$v6"; then
    warn "Could not download Cloudflare IP ranges; using the built-in list."
    v4="173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18
190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13
104.24.0.0/14 172.64.0.0/13 131.0.72.0/22"
    v6="2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32"
  fi
  tr ' ' '\n' <<<"$v4"$'\n'"$v6" | grep -E "$cidr" | sed 's/^/    set_real_ip_from /; s/$/;/'
}

write_nginx_config() {
  step "Writing nginx config for: ${SERVER_NAMES}"
  local listen_block ssl_block=""
  local ipv6=0
  [[ -s /proc/net/if_inet6 ]] && ipv6=1
  listen_block="    listen 80;"
  [[ $ipv6 == 1 ]] && listen_block+="
    listen [::]:80;"

  # Optional: a Cloudflare Origin Certificate, for Cloudflare SSL mode "Full (strict)".
  if [[ -n "${ORIGIN_CERT}" && -n "${ORIGIN_KEY}" ]]; then
    [[ -f "$ORIGIN_CERT" && -f "$ORIGIN_KEY" ]] || die "ORIGIN_CERT or ORIGIN_KEY file not found."
    listen_block+="
    listen 443 ssl;"
    [[ $ipv6 == 1 ]] && listen_block+="
    listen [::]:443 ssl;"
    listen_block+="
    http2 on;"
    ssl_block="
    ssl_certificate     ${ORIGIN_CERT};
    ssl_certificate_key ${ORIGIN_KEY};
    ssl_protocols       TLSv1.2 TLSv1.3;"
    ok "Origin certificate found: also listening on 443"
  fi

  local tmp
  tmp="$(mktemp)"
  cat >"$tmp" <<EOF
# MEAYAR docs site. Generated by scripts/deploy/lib.sh on $(date -u +%Y-%m-%dT%H:%M:%SZ).
# Re-run deploy.sh to regenerate; manual edits are overwritten.
# HTTPS is terminated by Cloudflare in front of this server.

# Vite puts content-hashed files in /assets/: safe to cache for a year.
map \$uri \$meayar_cache_control {
    ~^/assets/  "public, max-age=31536000, immutable";
    default     "no-cache";
}

server {
${listen_block}
    server_name ${SERVER_NAMES};
${ssl_block}
    root ${WEB_ROOT}/current;
    index index.html;

    server_tokens off;
    charset utf-8;
    client_max_body_size 1m;

    # Real visitor IP from Cloudflare
$(cloudflare_ranges)
    real_ip_header CF-Connecting-IP;

    access_log /var/log/nginx/${APP_NAME}.access.log;
    error_log  /var/log/nginx/${APP_NAME}.error.log warn;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/javascript text/javascript application/json image/svg+xml font/woff2;

    add_header Cache-Control           \$meayar_cache_control;
    add_header X-Content-Type-Options  "nosniff" always;
    add_header Referrer-Policy         "strict-origin-when-cross-origin" always;
    add_header X-Frame-Options         "SAMEORIGIN" always;

    location = /healthz {
        access_log off;
        default_type text/plain;
        return 200 "ok\n";
    }

    # Release metadata is not public.
    location ~ /\. {
        deny all;
    }

    location /assets/ {
        # A missing hashed file is a 404, never index.html (which would then be cached for a year).
        try_files \$uri =404;
    }

    location / {
        # Single-page app: unknown paths fall back to the docs entry page.
        try_files \$uri \$uri/ /index.html;
    }
}
EOF
  # Install the new site, test the whole nginx config, and put the old one back if the test fails.
  local backup=""
  if [[ -f "$NGINX_SITE" ]]; then
    backup="$(mktemp)"
    cp -a "$NGINX_SITE" "$backup"
  fi
  install -m 644 "$tmp" "$NGINX_SITE"
  rm -f "$tmp"
  ln -sfn "$NGINX_SITE" "$NGINX_SITE_LINK"

  # The stock "Welcome to nginx" site would answer for the server IP; take it out.
  local default_removed=0
  if [[ -e /etc/nginx/sites-enabled/default ]]; then
    rm -f /etc/nginx/sites-enabled/default
    default_removed=1
  fi

  local test_out
  if ! test_out="$(nginx -t 2>&1)"; then
    printf '%s\n' "$test_out" | sed 's/^/    /' >&2
    if [[ -n "$backup" ]]; then
      cp -a "$backup" "$NGINX_SITE"
    else
      rm -f "$NGINX_SITE" "$NGINX_SITE_LINK"
    fi
    [[ $default_removed == 1 && -e /etc/nginx/sites-available/default ]] \
      && ln -sfn /etc/nginx/sites-available/default /etc/nginx/sites-enabled/default
    rm -f "$backup"
    die "nginx rejected the new config, so the previous config was restored."
  fi
  rm -f "$backup"
  [[ $default_removed == 1 ]] && ok "Disabled the default nginx site"
  ok "nginx config test passed"
  ok "Wrote ${NGINX_SITE}"
}

reload_nginx() {
  step "Reloading nginx"
  # "9>&-": nginx must not inherit the deploy lock, or it would hold it forever.
  if [[ -d /run/systemd/system ]]; then
    systemctl enable nginx >/dev/null 2>&1 9>&- || true
    systemctl reload-or-restart nginx 9>&-
  elif pgrep -x nginx >/dev/null; then
    nginx -s reload 9>&-
  else
    nginx 9>&-
  fi
  ok "nginx reloaded"
}

open_firewall() {
  if command -v ufw >/dev/null && ufw status 2>/dev/null | grep -q "Status: active"; then
    step "Opening the firewall for HTTP"
    ufw allow 'Nginx Full' >/dev/null
    ok "ufw: allowed ports 80 and 443"
  fi
}

# ---------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------
smoke_test() {
  step "Checking the live site"
  local host="${DOMAIN}" code commit
  sleep 1
  code="$(curl -s -o /dev/null -w '%{http_code}' -H "Host: ${host}" http://127.0.0.1/healthz || true)"
  [[ "$code" == "200" ]] || die "Health check http://127.0.0.1/healthz returned ${code:-no answer}."
  code="$(curl -s -o /dev/null -w '%{http_code}' -H "Host: ${host}" http://127.0.0.1/ || true)"
  [[ "$code" == "200" ]] || die "The home page returned ${code:-no answer}."
  curl -s -H "Host: ${host}" http://127.0.0.1/ | grep -qi '<div id="root"' \
    || warn "Home page loaded but does not look like the docs app."
  commit="$(cat "${WEB_ROOT}/current/.commit" 2>/dev/null || echo unknown)"
  ok "http://${host} is up (commit ${commit})"
}
