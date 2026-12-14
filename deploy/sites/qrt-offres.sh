#!/usr/bin/env bash
# Relevé hebdomadaire des prix Cdiscount et Fnac (flux Awin) pour Quel Robot Tondeuse.
# Propriétaire : une fois par semaine (16/11/2026), puis deux fois par jour à 12 h et minuit (28/11/2026).
# Télécharge les flux (adresses privées dans ~/.config/toutou/awin.env), met à jour content/offres/offres.json
# dans une copie de travail à part, puis envoie sur la branche en ligne si les prix ont changé
# (la mise à jour automatique du site les publie dans l'heure).
set -euo pipefail
REPO=/home/administrator/sites-src/robot-tondeuse
WORK=/home/administrator/sites-work-offres
FEEDS=/home/administrator/.cache/qrt-feeds
BRANCH=claude/setup-nextjs-apple-guide-En4gb
mkdir -p "$FEEDS"; chmod 700 "$FEEDS"
set -a; . /home/administrator/.config/toutou/awin.env; set +a
curl -sf --max-time 1800 -o "$FEEDS/cdiscount.csv.gz.new" "$AWIN_FEED_CDISCOUNT" && mv "$FEEDS/cdiscount.csv.gz.new" "$FEEDS/cdiscount.csv.gz"
curl -sf --max-time 300 -o "$FEEDS/fnac.csv.gz.new" "$AWIN_FEED_FNAC" && mv "$FEEDS/fnac.csv.gz.new" "$FEEDS/fnac.csv.gz"
# Flux Fnac + Cdiscount du site vidéoprojecteur (propriétaire, 02/12/2026).
curl -sf --max-time 900 -o "$FEEDS/multi.csv.gz.new" "$AWIN_FEED_MULTI" && mv "$FEEDS/multi.csv.gz.new" "$FEEDS/multi.csv.gz"
[[ -e "$WORK/.git" ]] || git -C "$REPO" worktree add -q --detach "$WORK"
cd "$WORK"
git fetch -q origin "$BRANCH"
git checkout -q -B offres "origin/$BRANCH"
node scripts/offres-awin.mjs "$FEEDS/cdiscount.csv.gz" "$FEEDS/fnac.csv.gz"
[[ -s "$FEEDS/multi.csv.gz" ]] && node scripts/offres-niche.mjs videoprojecteur "$FEEDS/multi.csv.gz" || echo "Relevé vidéoprojecteur en échec" >&2
# Historique jour par jour des prix Fnac/Cdiscount du vidéoprojecteur : pages Promo et Black Friday (propriétaire, 11/12/2026).
VP_HISTO=()
if [[ -f scripts/gc/historique-niche.mjs ]]; then
  node scripts/gc/historique-niche.mjs videoprojecteur && VP_HISTO=(niches/videoprojecteur/historique-prix.json) || echo "Historique vidéoprojecteur en échec" >&2
fi
rm -f "$FEEDS/cdiscount.csv.gz"  # 700 Mo, retéléchargé chaque semaine
# Literie : flux Mon Lit Cabane, une fois par nuit (passage de minuit, heure de Paris ; propriétaire, 10/12/2026).
LITERIE=(niches/literie/catalogue.json niches/literie/photos-produits.json public/images/literie/produits)
if [[ "$(TZ=Europe/Paris date +%H)" == 00 || "${RELEVE_MLC:-}" == 1 ]] && [[ -x scripts/literie/releve-monlitcabane.sh ]]; then
  bash scripts/literie/releve-monlitcabane.sh || { echo "Relevé Mon Lit Cabane en échec, fichiers literie remis en l'état" >&2; git checkout -q -- "${LITERIE[@]}"; git clean -qfd -- public/images/literie/produits; }
fi
# TV Belgique : flux Awin Coolblue BE + Vanden Borre BE, à chaque passage (14/12/2026 : les prix restaient ceux du 13/12).
# Adresse privée dans ~/.config/toutou/awin-tv-feed.url (jamais affichée).
TV=()
if [[ -f scripts/tv-be/flux-awin.py && -s /home/administrator/.config/toutou/awin-tv-feed.url ]]; then
  if curl -sf --max-time 900 -o "$FEEDS/tv-be.csv.gz.new" "$(cat /home/administrator/.config/toutou/awin-tv-feed.url)" && mv "$FEEDS/tv-be.csv.gz.new" "$FEEDS/tv-be.csv.gz" \
     && python3 -I scripts/tv-be/flux-awin.py "$FEEDS/tv-be.csv.gz" "$(date +%F)"; then TV=(niches/tv-be/catalogue.json niches/tv-be/offres.json)
  else echo "Relevé TV Belgique en échec, fichiers TV remis en l'état" >&2; git checkout -q -- niches/tv-be/catalogue.json niches/tv-be/offres.json; fi
fi
git add content/offres/offres.json niches/videoprojecteur/offres.json "${VP_HISTO[@]}" "${LITERIE[@]}" "${TV[@]}"
if git diff --cached --quiet; then echo "Prix inchangés."; exit 0; fi
git commit -qm "chore(offres): Cdiscount and Fnac prices (twice a day), Mon Lit Cabane feed (nightly)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do
  if git push -q origin "HEAD:$BRANCH"; then echo "Prix envoyés."; exit 0; fi
  git fetch -q origin "$BRANCH" && git rebase -q "origin/$BRANCH"
done
echo "Envoi impossible après 3 essais." >&2; exit 1
