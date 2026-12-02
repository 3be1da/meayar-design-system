#!/usr/bin/env bash
# Update the live MEAYAR docs site with the latest code. Run deploy.sh once first.
#
#   sudo ./redeploy.sh              pull the latest commits; rebuild and publish if anything changed
#   sudo ./redeploy.sh --force      rebuild and publish even if there is nothing new
#   sudo ./redeploy.sh --rollback   put the previous release back live (no build)
#   sudo ./redeploy.sh --list       show the kept releases
#
# The new build only goes live after it builds and passes the tests. If any step fails,
# the site keeps running the current version.
# Set RUN_TESTS=0 to skip the tests.

# shellcheck source=scripts/deploy/lib.sh
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/scripts/deploy/lib.sh"

main() {
MODE="update"
case "${1:-}" in
  "")            ;;
  -f|--force)    MODE="force" ;;
  --rollback)    MODE="rollback" ;;
  --list)        MODE="list" ;;
  -h|--help)     sed -n '2,12p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit 0 ;;
  *)             die "Unknown option: $1 (see --help)" ;;
esac

require_root "$@"
[[ -f "$CONFIG_FILE" ]] || die "No $CONFIG_FILE yet. Run the first deploy: sudo ./deploy.sh your-domain.com"
load_config
: "${DOMAIN:?DOMAIN missing in $CONFIG_FILE}"
: "${ORIGIN_CERT:=}" "${ORIGIN_KEY:=}"

list_releases() {
  local live
  live="$(readlink -f "${WEB_ROOT}/current" 2>/dev/null || true)"
  local dir
  while IFS= read -r dir; do
    printf '  %s  commit %s%s\n' "$(basename "$dir")" "$(cat "$dir/.commit" 2>/dev/null || echo '?')" \
      "$([[ "$dir" == "$live" ]] && echo '   ← live')"
  done < <(releases_newest_first)
}

if [[ "$MODE" == "list" ]]; then
  list_releases
  exit 0
fi

take_lock

if [[ "$MODE" == "rollback" ]]; then
  step "Rolling back"
  live="$(readlink -f "${WEB_ROOT}/current")"
  previous=""
  while IFS= read -r dir; do
    if [[ "$dir" == "$live" ]]; then found=1; continue; fi
    if [[ "${found:-}" == "1" ]]; then previous="$dir"; break; fi
  done < <(releases_newest_first)
  [[ -n "$previous" ]] || die "There is no older release to go back to."
  ln -sfn "$previous" "${WEB_ROOT}/current.tmp"
  mv -Tf "${WEB_ROOT}/current.tmp" "${WEB_ROOT}/current"
  ok "Live: $(basename "$previous") (commit $(cat "$previous/.commit" 2>/dev/null || echo '?'))"
  warn "The next redeploy will publish the latest code again. To stay on this version, revert the commit in git."
  smoke_test
  exit 0
fi

if [[ "${MEAYAR_PULLED:-}" == "1" ]]; then
  ok "Running the freshly pulled scripts"
else
  step "Getting the latest code (${GIT_BRANCH})"
  cd "$REPO_DIR"
  if [[ -n "$(git status --porcelain --untracked-files=no)" ]]; then
    git status --short --untracked-files=no >&2
    die "The server copy has local edits (above). Commit them elsewhere, or discard with: git checkout -- ."
  fi
  before="$(git rev-parse HEAD)"
  git fetch --quiet origin "$GIT_BRANCH"
  git checkout --quiet "$GIT_BRANCH"
  git merge --ff-only --quiet "origin/${GIT_BRANCH}" \
    || die "Can't fast-forward to origin/${GIT_BRANCH} (the server branch has its own commits)."
  after="$(git rev-parse HEAD)"

  if [[ "$before" == "$after" ]]; then
    if [[ "$MODE" != "force" ]]; then
      ok "Already up to date ($(git rev-parse --short HEAD)). Nothing to deploy. Use --force to rebuild anyway."
      exit 0
    fi
    ok "No new commits; rebuilding because of --force"
  else
    ok "$(git rev-list --count "${before}..${after}") new commit(s):"
    git log --oneline --no-decorate "${before}..${after}" | sed 's/^/    /'
  fi

  # The pull may have changed these scripts. Bash reads a script while running it, so restart
  # on the new copy before building (it keeps the same settings and skips the pull).
  if [[ "$before" != "$after" ]]; then
    exec env MEAYAR_PULLED=1 RUN_TESTS="$RUN_TESTS" bash "$REPO_DIR/redeploy.sh" --force
  fi
fi

install_node
build_site
# The nginx template lives in this repo, so an updated template ships with the code.
write_nginx_config
publish_release
reload_nginx
smoke_test

printf '\n%sDone.%s Live on http://%s. Undo with: sudo ./redeploy.sh --rollback\n' "$C_GREEN" "$C_OFF" "$DOMAIN"
}

# Everything runs inside main() so bash has read the whole file before git can change it.
main "$@"
exit $?
