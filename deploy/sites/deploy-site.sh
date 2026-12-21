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
# Priorité aux chantiers (13/12/2026) : une mise à jour automatique (relevé de prix, nouvel article) ne passe pas devant
# le build d'un agent qui construit. Si un build qui n'est pas un déploiement (étiquette sans « -deploy ») tourne ou
# attend dans la file de vps-build, on laisse passer ce tour : le minuteur horaire reprendra l'écart ensuite.
if [[ "$FORCE" != "--force" ]]; then
  for f in /run/safeguard/hold.* /run/safeguard/wait.*; do
    [[ -e "$f" ]] || continue
    lab=$(awk '{print $3}' "$f" 2>/dev/null)
    if [[ -n "$lab" && "$lab" != *-deploy ]]; then echo "$NAME : un chantier ($lab) construit, mise à jour reportée au prochain tour."; exit 0; fi
  done
fi
[[ -d "$SRC/.git" ]] || git clone -q "https://github.com/boutiqueambiancejapon-sketch/$REPO.git" "$SRC"
git -C "$SRC" fetch -q origin "$BRANCH"
# Miroir à jour (21/12/2026) : le dossier de travail suit la version téléchargée, pour qu'un agent ou le cockpit qui lit
# ~/sites-src/<site> ne tombe jamais sur une version périmée. Ne touche pas un dossier qui a des changements suivis.
if [[ -z "$(git -C "$SRC" status --porcelain --untracked-files=no)" ]]; then git -C "$SRC" checkout -q --detach "origin/$BRANCH" || true; fi
SHA=$(git -C "$SRC" rev-parse --short=12 "origin/$BRANCH")
CUR=$(basename "$(readlink -f "$ROOT/current" 2>/dev/null || echo none)")
if [[ "$SHA" == "$CUR" && "$FORCE" != "--force" ]]; then echo "$NAME déjà à jour ($SHA)."; exit 0; fi
# Moteur à plusieurs sites (dossier niches/) : si le changement ne touche que les dossiers d'AUTRES sites
# (niches/<autre>/, public/images/<autre>/, components/<autre>/), ce site n'est pas reconstruit. Le 10/12/2026, une phrase corrigée sur la
# literie reconstruisait aussi QRT, le robot aspirateur et le vidéoprojecteur (processeur saturé). Le prochain vrai
# changement reprend l'écart depuis la version en ligne, rien n'est perdu.
if [[ "$FORCE" != "--force" && -d "$SRC/niches" && "$CUR" != none ]] && git -C "$SRC" cat-file -e "$CUR^{commit}" 2>/dev/null; then
  CHANGES=$(git -C "$SRC" diff --name-only "$CUR" "origin/$BRANCH")
  # Niche du site : NEXT_PUBLIC_SITE de son .env (tv-fr et tv-nl partagent la niche tv-be), sinon le nom du site.
  NICHE=$(grep -m1 '^NEXT_PUBLIC_SITE=' "$ROOT/shared/.env" 2>/dev/null | cut -d= -f2- || true); NICHE=${NICHE:-$NAME}
  AUTRES=$(git -C "$SRC" ls-tree -d --name-only "origin/$BRANCH" niches/ | sed 's#^niches/##' | grep -vxF -e "$NICHE" -e _modele || true)
  # Prix lus au rendu (14/12/2026, docs/usine/prix-au-rendu.md du moteur) : scripts/usine/donnees.conf liste les fichiers
  # de relevé et leur niche. « rendu » : fichier de CE site lu au moment de servir, recopié dans la version en ligne sans
  # reconstruction. Fichier de relevé d'une AUTRE niche (« rendu » ou « build ») : ignoré par ce site.
  DONNEES=$(git -C "$SRC" show "origin/$BRANCH:scripts/usine/donnees.conf" 2>/dev/null | grep -vE '^\s*(#|$)' || true)
  # Lot 3 (15/12/2026) : un chemin finissant par « / » vaut pour tout le dossier, « /* » pour les fichiers posés
  # directement dedans (public/images/* : couvertures de QRT, pas public/images/<niche>/). Mode « seul » : texte ou image
  # d'un seul site, qui reconstruit ce site et jamais les autres (comme « build »).
  ligne_donnees() {
    local niche chemin mode
    while read -r niche chemin mode _; do
      [[ -z "$chemin" ]] && continue
      if [[ "$chemin" == */\* ]]; then
        local dossier=${chemin%\*}
        [[ "$1" == "$dossier"* && "${1#"$dossier"}" != */* ]] || continue
      elif [[ "$chemin" == */ ]]; then
        [[ "$1" == "$chemin"* ]] || continue
      else
        [[ "$1" == "$chemin" ]] || continue
      fi
      echo "$niche $mode"; return
    done <<<"$DONNEES"
  }
  SEUL_AUTRES=1
  A_COPIER=()
  while IFS= read -r f; do
    [[ -z "$f" ]] && continue
    d=$(ligne_donnees "$f")
    if [[ -n "$d" ]]; then
      if [[ "${d% *}" != "$NICHE" ]]; then continue; fi
      if [[ "${d#* }" == rendu ]]; then A_COPIER+=("$f"); continue; fi
      SEUL_AUTRES=0; break
    fi
    n=$(sed -nE 's#^(niches|public/images|components)/([^/]+)/.*#\2#p' <<<"$f")
    if [[ -z "$n" ]] || ! grep -qxF "$n" <<<"$AUTRES"; then SEUL_AUTRES=0; break; fi
  done <<<"$CHANGES"
  if [[ -n "$CHANGES" && $SEUL_AUTRES == 1 ]]; then
    for f in "${A_COPIER[@]}"; do
      # Écriture dans un fichier voisin puis renommage : le site ne lit jamais un relevé à moitié écrit.
      git -C "$SRC" show "origin/$BRANCH:$f" >"$ROOT/current/$f.nouveau" && chmod 644 "$ROOT/current/$f.nouveau"
      if cmp -s "$ROOT/current/$f.nouveau" "$ROOT/current/$f"; then rm -f "$ROOT/current/$f.nouveau"
      else mv -f "$ROOT/current/$f.nouveau" "$ROOT/current/$f" && echo "$NAME : relevé recopié sans reconstruction ($f)"; fi
    done
    echo "$NAME : seuls des relevés ou d'autres sites ont changé depuis $CUR, pas de reconstruction."; exit 0
  fi
fi
# Échec de mise en ligne (13/12/2026) : le 13/12, un test fragile a bloqué QRT, vidéoprojecteur et literie pendant 2 h
# sans que personne le voie. Désormais chaque échec crée tout de suite une remontée pour le chef du site dans le cockpit
# (Nina pour le moteur produits, Marco pour le reste), une seule par site et par version.
# Sortie gardée (15/12/2026, P676) : le 14/12, QRT a échoué 4 fois et le journal avait déjà tourné quand on l'a lu.
# Contrôles et construction écrivent aussi dans un fichier ; en cas d'échec, les 80 dernières lignes partent dans le
# journal du système (journalctl -t deploy-echec) et le fichier complet reste dans ~/sites-logs/deploy-echecs/ (30 jours).
ECHECS=/home/administrator/sites-logs/deploy-echecs
mkdir -p "$ECHECS" && find "$ECHECS" -name '*.log' -mtime +30 -delete 2>/dev/null || true
SORTIE=$(mktemp)
trap 'rm -f "$SORTIE"' EXIT
garder_sortie() {
  local f="$ECHECS/$NAME-$SHA-$(date +%Y%m%d-%H%M).log"
  cp "$SORTIE" "$f" 2>/dev/null || f="(copie impossible)"
  tail -n 80 "$SORTIE" | logger -t deploy-echec -p user.err 2>/dev/null || true
  logger -t deploy-echec -p user.err "$NAME $SHA : $1 Sortie complète : $f" 2>/dev/null || true
  echo "Sortie complète gardée : $f"
  LOG_ECHEC=$f
}
remonter() {
  local chef=24; [[ -d "$SRC/niches" ]] && chef=5
  sqlite3 -cmd '.timeout 10000' /var/lib/controle/controle.db "INSERT OR IGNORE INTO remontees (key, ts, kind, site, title, detail, chef_id, status) VALUES ('deploy-$NAME-$SHA', $(date +%s)000, 'panne', '$NAME', 'Mise en ligne bloquée : $NAME', '$1 Version $SHA. Journal : journalctl -t deploy-echec ; sortie complète : ${LOG_ECHEC:-journalctl -u site-deploy@$NAME}. Le site en ligne garde sa version précédente ; corriger la cause, jamais relancer en boucle.', $chef, 'a_trier')" 2>/dev/null || true
}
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
  (cd "$DEST" && bash -euo pipefail scripts/usine/pre-deploy.sh "$NAME") 2>&1 | tee -a "$SORTIE" || { echo "✗ contrôles en échec : rien n'est mis en ligne ($NAME)"; garder_sortie "Contrôles en échec."; remonter "Contrôles avant mise en ligne en échec (tests)."; exit 1; }
fi
(cd "$DEST" && NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 vps-build --name "$NAME-deploy" -- npx next build ${NEXT_BUILD_FLAGS:-}) 2>&1 | tee -a "$SORTIE" || { echo "✗ construction en échec : rien n'est mis en ligne ($NAME)"; garder_sortie "Construction en échec."; remonter "Construction en échec (build)."; exit 1; }
chgrp -R sites "$DEST/.next" && chmod -R g+w "$DEST/.next"
ln -sfn "$DEST" "$ROOT/current.new" && mv -T "$ROOT/current.new" "$ROOT/current"
sudo systemctl restart "site@$NAME"
ls -1dt "$ROOT"/releases/* | tail -n +3 | xargs -r sudo rm -rf  # cache écrit par l utilisateur sites
echo "✓ $NAME en ligne : $SHA (port $PORT)"
# Mise en ligne réussie : les alertes « Mise en ligne bloquée » de ce site sont réglées, on les ferme (14/12/2026).
sqlite3 -cmd '.timeout 10000' /var/lib/controle/controle.db "UPDATE remontees SET status = 'fermee', closed = $(date +%s)000, reason = 'Réglé : site remis en ligne ($SHA).' WHERE key LIKE 'deploy-$NAME-%' AND status = 'a_trier'" 2>/dev/null || true
