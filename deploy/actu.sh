#!/usr/bin/env bash
# Une actualité Discover sur la branche v2, mise en ligne dans la foulée (toutou-actu-*.timer, 02/12/2026).
#   deploy/actu.sh
# Sa propre copie (~/toutou-actu) : ne gêne ni ~/Toutou ni la tâche de nuit (~/toutou-seo).
set -euo pipefail

TYPE=actu
REPO_URL=https://github.com/boutiqueambiancejapon-sketch/toutougourmet
WORK=/home/administrator/toutou-actu
LOGS=/home/administrator/toutou-seo-logs/articles
LOCK=/home/administrator/.toutou-actu.lock
export PATH=/home/administrator/.local/bin:/usr/local/bin:/usr/bin:/bin

mkdir -p "$LOGS"
exec 9>"$LOCK"
flock -n 9 || { echo "Un article est déjà en cours."; exit 1; }
exec >>"$LOGS/$(date +%F)-$TYPE.log" 2>&1
echo "=== $(date -Is) début ($TYPE)"

[[ -d "$WORK/.git" ]] || git clone --quiet "$REPO_URL" "$WORK"
cd "$WORK"
git fetch --quiet origin v2
git checkout --quiet -B article origin/v2
git clean -fdq -e node_modules
npm ci --no-audit --no-fund --silent

BEFORE=$(git rev-parse HEAD)
claude -p "Date et heure : $(TZ=Europe/Paris date '+%A %d %B %Y, %H:%M').

$(cat deploy/actu-prompt.md)" --permission-mode auto --output-format text

if [[ "$(git rev-parse HEAD)" == "$BEFORE" ]]; then
  echo "✗ Aucun commit : pas d'article."
  exit 1
fi

# Contrôle de rédaction avant publication (scripts/lint-redaction.sh, 02/12/2026) : une passe de correction, sinon rien n'est publié.
NEW=$(git diff --name-only --diff-filter=A "$BEFORE" HEAD -- 'content/*.mdx' | tr '\n' ' ')
if [[ -n "$NEW" ]] && ! bash scripts/lint-redaction.sh $NEW > "$LOGS/lint.txt"; then
  cat "$LOGS/lint.txt"
  claude -p "Corrige ces défauts de rédaction dans $NEW, sans rien changer d'autre (règle 50 du skill boileau), puis git commit --amend --no-edit :
$(cat "$LOGS/lint.txt")" --permission-mode auto --output-format text
  if ! bash scripts/lint-redaction.sh $NEW; then echo "✗ Défauts de rédaction restants : rien n'est publié."; exit 1; fi
fi

for i in 1 2 3; do
  git fetch --quiet origin v2
  if git rebase --quiet origin/v2 && git push --quiet origin HEAD:v2; then
    echo "✓ Poussé sur v2 : $(git log -1 --format='%h %s')"
    sudo -n systemctl start --no-block toutou-deploy.service || echo "Mise en ligne à la prochaine heure pile."
    exit 0
  fi
  git rebase --abort 2>/dev/null || true
  sleep $((i * 10))
done
echo "✗ Push impossible (conflit) : commit gardé sur la branche locale article de $WORK"
exit 1
