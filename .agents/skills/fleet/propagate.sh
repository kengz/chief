#!/usr/bin/env bash
# Supported propagation: clean fast-forward and verified install, without fleet messaging.
# propagate.sh --self <checkout> <approved-origin> <reviewed-commit> | --selftest
set -uo pipefail
export GIT_NO_REPLACE_OBJECTS=1
if [ -z "${PROPAGATE_HERE-}" ] && [ "${1-}" != "--selftest" ]; then
  copy=$(mktemp "${TMPDIR:-/tmp}/propagate.XXXXXX") && cp "$0" "$copy" \
    && PROPAGATE_HERE="$(cd "$(dirname "$0")" && pwd)" PROPAGATE_COPY="$copy" exec bash "$copy" "$@"
fi
[ -z "${PROPAGATE_COPY-}" ] || trap 'rm -f "$PROPAGATE_COPY"' EXIT
installation_check() {
  local out
  out=$(./install.sh 2>&1) || { printf '%s\n' "$out" >&2; return 1; }
  printf '%s\n' "$out"
  printf '%s\n' "$out" | grep -Eq '(^|[^[:alnum:]_])(NOTE|NOT CHECKED)(:|[[:space:]])' && return 1
  out=$(./install.sh --check 2>&1) || { printf '%s\n' "$out" >&2; return 1; }
  printf '%s\n' "$out"
  printf '%s\n' "$out" | grep -Eq '(^|[^[:alnum:]_])(NOTE|NOT CHECKED)(:|[[:space:]])' && return 1
  return 0
}

self_only() {
  [ "$#" = 3 ] || { echo "usage: propagate.sh --self <checkout> <approved-origin> <reviewed-commit>" >&2; return 2; }
  local origin=$2 pin=$3 root current
  printf '%s\n' "$pin" | grep -Eq '^[0-9a-f]{40}$' || { echo "REVIEWED COMMIT REQUIRED" >&2; return 2; }
  cd -P "$1" || return 1
  root=$(git rev-parse --show-toplevel) && [ "$(cd -P "$root" && pwd -P)" = "$(pwd -P)" ] ||
    { echo "CHECKOUT ROOT REQUIRED" >&2; return 1; }
  [ "$(git symbolic-ref --quiet HEAD)" = refs/heads/main ] ||
    { echo "MAIN BRANCH REQUIRED" >&2; return 1; }
  [ "$(git remote get-url origin)" = "$origin" ] ||
    { echo "APPROVED ORIGIN DOES NOT MATCH" >&2; return 1; }
  git diff --quiet && git diff --cached --quiet || { echo "BEHIND: tracked changes; preserved" >&2; return 1; }
  current=$(git rev-parse HEAD) || return 1
  git fetch --no-tags -- "$origin" refs/heads/main || return 1
  [ "$(git rev-parse FETCH_HEAD)" = "$pin" ] ||
    { echo "REMOTE MAIN DIFFERS FROM REVIEWED COMMIT" >&2; return 1; }
  git merge-base --is-ancestor "$current" "$pin" || { echo "BEHIND: divergent history; preserved" >&2; return 1; }
  [ "$(git symbolic-ref --quiet HEAD)" = refs/heads/main ] && [ "$(git rev-parse HEAD)" = "$current" ] &&
    git diff --quiet && git diff --cached --quiet || { echo "CHECKOUT CHANGED DURING FETCH" >&2; return 1; }
  # Git refuses untracked-path collisions; no checkout/reset/stash restores anything.
  git merge --ff-only --no-overwrite-ignore "$pin" || return 1
  [ "$(git rev-parse HEAD)" = "$pin" ] && git diff --quiet && git diff --cached --quiet || return 1
  installation_check || return 1
  echo "$(hostname -s) CURRENT $pin"
}

if [ "${1-}" = "--selftest" ]; then
  set -e
  t=$(mktemp -d); trap 'rm -rf "${t:?}"' EXIT
  script="$(cd "$(dirname "$0")" && pwd)/$(basename "$0")"
  git init -q --bare "$t/origin"
  git init -q "$t/source"
  cd "$t/source"
  git config user.name Validation; git config user.email validation@example.invalid
  git symbolic-ref HEAD refs/heads/main
  printf '#!/bin/sh\nexit 0\n' > install.sh; chmod +x install.sh
  git add .; git commit -qm initial
  git remote add origin "$t/origin"; git push -q origin main
  git -C "$t/origin" symbolic-ref HEAD refs/heads/main
  git clone -q "$t/origin" "$t/target"
  pin=$(git rev-parse HEAD)
  bash "$script" --self "$t/target" "$t/origin" "$pin" > "$t/result"
  grep -q ' CURRENT ' "$t/result"
  echo 'SELFTEST PASS: qualified clean source reports CURRENT'
  echo next > next; git add .; git commit -qm next; git push -q origin main
  pin=$(git rev-parse HEAD)
  bash "$script" --self "$t/target" "$t/origin" "$pin" > "$t/result"
  test "$(git rev-parse HEAD)" = "$(git -C "$t/target" rev-parse HEAD)"
  echo 'SELFTEST PASS: supported --self fast-forwards clean source'
  start=$pin
  fails() {
    if bash "$script" --self "$1" "$2" "$3" > "$t/result" 2>&1; then exit 1; fi
    grep -q "$4" "$t/result"
    test "$(git -C "$t/target" rev-parse HEAD)" = "$start"
  }
  fails "$t/target" "$t/unapproved" "$pin" 'APPROVED ORIGIN'
  mkdir "$t/target/subdir"
  fails "$t/target/subdir" "$t/origin" "$pin" 'CHECKOUT ROOT'
  git -C "$t/target" checkout -qb scratch
  fails "$t/target" "$t/origin" "$pin" 'MAIN BRANCH'
  git -C "$t/target" checkout -q main
  prior=$(git rev-parse HEAD^)
  fails "$t/target" "$t/origin" "$prior" 'DIFFERS FROM REVIEWED'
  echo 'SELFTEST PASS: wrong origin, root, branch and reviewed commit are refused'
  printf '%s\n' 'collision' > .gitignore
  git add .gitignore; git commit -qm ignore; git push -q origin main
  pin=$(git rev-parse HEAD)
  bash "$script" --self "$t/target" "$t/origin" "$pin" > "$t/result"
  start=$pin
  printf '%s\n' 'upstream' > collision
  git add -f collision; git commit -qm collision; git push -q origin main
  pin=$(git rev-parse HEAD)
  printf '%s\n' 'keep local' > "$t/target/collision"
  fails "$t/target" "$t/origin" "$pin" 'would be overwritten'
  grep -qx 'keep local' "$t/target/collision"
  echo 'SELFTEST PASS: an ignored collision is refused and preserved'
  echo dirty >> "$t/target/install.sh"
  cp "$t/target/install.sh" "$t/preimage"
  if pin=$(git rev-parse HEAD)
  bash "$script" --self "$t/target" "$t/origin" "$pin" > "$t/result" 2>&1; then exit 1; fi
  cmp "$t/preimage" "$t/target/install.sh"
  echo 'SELFTEST PASS: dirty source is refused and preserved'
  if bash "$script" > "$t/result" 2>&1; then exit 1; fi
  grep -q RETIRED "$t/result"
  echo 'SELFTEST PASS: old fleet-wide entry point fails closed without messages'
  mkdir "$t/warnings"
  for phase in install check; do
    for warning in 'NOTE: unknown installed copy' 'NOT CHECKED: unavailable hook trust'; do
      printf '#!/bin/sh\nif [ "%s" = install ] || [ "$1" = --check ]; then echo "%s"; fi\nexit 0\n' "$phase" "$warning" > "$t/warnings/install.sh"
      chmod +x "$t/warnings/install.sh"
      if (cd "$t/warnings" && installation_check >/dev/null 2>&1); then exit 1; fi
    done
  done
  echo 'SELFTEST PASS: installer/check warnings reject CURRENT'
  exit 0
fi
if [ "${1-}" = "--self" ]; then shift; self_only "$@"; else
  echo 'RETIRED: fleet-wide vault propagation is not supported. Use --self <checkout> <approved-origin> <reviewed-commit>; send authorized notices through the native provider.' >&2
  exit 2
fi
