#!/usr/bin/env bash
# Met en ligne la dernière version d'un site hébergé sur le VPS (hors Toutou Gourmet).
# Usage (administrator) : deploy-site.sh <nom> [--force]
# Construit dans /srv/sites/<nom>/releases/<sha> (le site servi n'est jamais touché pendant le build),
# garde 2 versions, réutilise node_modules si package-lock.json n'a pas changé, redémarre site@<nom>.
set -euo pipefail
command -v vps-build >/dev/null || vps-build() { while [[ $1 != -- ]]; do shift; done; shift; "$@"; }
NAME=${1:?nom du site}
FORCE=${2:-}
CONF=/home/administrator/Toutou/deploy/sites/sites.conf
read -r _ REPO PORT BRANCH < <(awk -v n="$NAME" '$1==n' "$CONF")
[[ -n "${REPO:-}" ]] || { echo "Site inconnu : $NAME"; exit 1; }
ROOT=/srv/sites/$NAME
SRC=/home/administrator/sites-src/$NAME
exec 9>"$ROOT/deploy.lock"; flock -n 9 || { echo "Déjà en cours."; exit 0; }
[[ -d "$SRC/.git" ]] || git clone -q "https://github.com/boutiqueambiancejapon-sketch/$REPO.git" "$SRC"
git -C "$SRC" fetch -q origin "$BRANCH"
SHA=$(git -C "$SRC" rev-parse --short=12 "origin/$BRANCH")
CUR=$(basename "$(readlink -f "$ROOT/current" 2>/dev/null || echo none)")
if [[ "$SHA" == "$CUR" && "$FORCE" != "--force" ]]; then echo "$NAME déjà à jour ($SHA)."; exit 0; fi
DEST=$ROOT/releases/$SHA
rm -rf "$DEST"; mkdir -p "$DEST"
git -C "$SRC" archive "origin/$BRANCH" | tar -x -C "$DEST"
PREV=$(readlink -f "$ROOT/current" 2>/dev/null || true)
if [[ -n "$PREV" && -d "$PREV/node_modules" ]] && cmp -s "$PREV/package-lock.json" "$DEST/package-lock.json"; then
  cp -al "$PREV/node_modules" "$DEST/node_modules"
else
  # npm ci exige un package-lock à jour ; certains dépôts (construits par Vercel avec npm install) ne le sont pas.
  (cd "$DEST" && { vps-build --name "$NAME-npm-ci" -- npm ci --no-audit --no-fund --loglevel=error || { echo "package-lock désynchronisé : npm install"; vps-build --name "$NAME-npm-install" -- npm install --no-audit --no-fund --loglevel=error; }; })
fi
# Étape propre à un site avant le build (ex. voyance-fiable : « rm -f middleware.ts », comme sa config Vercel).
[[ -f "$ROOT/shared/prebuild.sh" ]] && (cd "$DEST" && bash "$ROOT/shared/prebuild.sh")
set -a; [[ -f "$ROOT/shared/.env" ]] && . "$ROOT/shared/.env"; set +a
# File d'attente commune du serveur (Safeguard) : un seul build à la fois, mémoire bornée.
# Garde-fous (propriétaire, 07/12/2026) : si le moteur fournit scripts/usine/pre-deploy.sh, il tourne avant la construction et
# bloque la mise en ligne en cas d'échec. Urgence seulement : SKIP_CHECKS=1.
if [[ -f "$DEST/scripts/usine/pre-deploy.sh" && "${SKIP_CHECKS:-0}" != 1 ]]; then
  echo "Contrôles avant mise en ligne ($NAME)"
  (cd "$DEST" && bash -euo pipefail scripts/usine/pre-deploy.sh "$NAME") || { echo "✗ contrôles en échec : rien n'est mis en ligne ($NAME)"; exit 1; }
fi
(cd "$DEST" && NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 vps-build --name "$NAME-deploy" -- npx next build ${NEXT_BUILD_FLAGS:-})
chgrp -R sites "$DEST/.next" && chmod -R g+w "$DEST/.next"
ln -sfn "$DEST" "$ROOT/current.new" && mv -T "$ROOT/current.new" "$ROOT/current"
sudo systemctl restart "site@$NAME"
ls -1dt "$ROOT"/releases/* | tail -n +3 | xargs -r sudo rm -rf  # cache écrit par l utilisateur sites
echo "✓ $NAME en ligne : $SHA (port $PORT)"
