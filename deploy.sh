#!/usr/bin/env bash
# First-time deploy of the MEAYAR docs site on a fresh Debian/Ubuntu server.
#
#   sudo ./deploy.sh meayar.example.com
#   sudo ./deploy.sh meayar.example.com www.meayar.example.com     (extra names)
#
# What it does:
#   1. Installs nginx, git, curl and Node.js (if missing or too old) and enables pnpm.
#   2. Installs dependencies, builds tokens + the React library, runs the tests,
#      and builds the docs site (apps/docs).
#   3. Publishes the build to /var/www/meayar/releases/<time> and points
#      /var/www/meayar/current at it.
#   4. Writes the nginx site (port 80, real visitor IPs from Cloudflare, caching,
#      security headers, /healthz), disables the default site and reloads nginx.
#   5. Checks that the site answers, and saves the settings for redeploy.sh.
#
# HTTPS is handled by Cloudflare, so nginx listens on port 80 only.
# That works with Cloudflare SSL mode "Flexible". For "Full (strict)", create a
# Cloudflare Origin Certificate and pass it in; nginx then also listens on 443:
#   sudo ORIGIN_CERT=/etc/ssl/cloudflare/origin.pem ORIGIN_KEY=/etc/ssl/cloudflare/origin.key \
#        ./deploy.sh meayar.example.com
#
# Optional environment variables:
#   RUN_TESTS=0       skip the test suite
#   GIT_BRANCH=main   branch redeploy.sh pulls
#   KEEP_RELEASES=5   how many old builds to keep for rollback
#   NODE_MAJOR=22     Node.js major version to install
#
# Safe to run again: it rebuilds and rewrites the nginx config with the same steps.

# shellcheck source=scripts/deploy/lib.sh
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/scripts/deploy/lib.sh"

usage() { sed -n '2,32p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }
[[ "${1:-}" == "-h" || "${1:-}" == "--help" ]] && usage 0

require_root "$@"
load_config

DOMAIN="${1:-${DOMAIN:-}}"
[[ -n "$DOMAIN" ]] || { warn "Missing domain."; usage 1; }
[[ "$DOMAIN" =~ ^[A-Za-z0-9.-]+$ ]] || die "Not a valid domain: $DOMAIN"
if [[ $# -gt 1 ]]; then
  SERVER_NAMES="$*"
else
  SERVER_NAMES="${SERVER_NAMES:-$DOMAIN}"
  [[ " $SERVER_NAMES " == *" $DOMAIN "* ]] || SERVER_NAMES="$DOMAIN"
fi
for name in $SERVER_NAMES; do
  [[ "$name" =~ ^[A-Za-z0-9.*-]+$ ]] || die "Not a valid domain: $name"
done
ORIGIN_CERT="${ORIGIN_CERT:-}"
ORIGIN_KEY="${ORIGIN_KEY:-}"

take_lock
printf '%sDeploying MEAYAR docs → %s%s\n' "$C_BLUE" "$SERVER_NAMES" "$C_OFF"
printf 'Repository: %s (%s)\n' "$REPO_DIR" "$(git -C "$REPO_DIR" rev-parse --short HEAD 2>/dev/null || echo 'no git')"

install_system_packages
install_node
build_site
write_nginx_config
publish_release
open_firewall
reload_nginx
save_config
smoke_test

cat <<EOF

${C_GREEN}Done.${C_OFF} The site is live on this server at http://${DOMAIN}

In Cloudflare:
  • DNS: an A record for ${DOMAIN} → this server's IP, with the orange cloud (Proxied) on.
  • SSL/TLS mode: $( [[ -n "$ORIGIN_CERT" ]] && echo '"Full (strict)"' || echo '"Flexible" (or add an Origin Certificate and use "Full (strict)", see the top of deploy.sh)' ).
  • Turn on "Always Use HTTPS" so visitors are sent to https://.

For new changes: sudo ./redeploy.sh
EOF
