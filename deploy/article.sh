#!/usr/bin/env bash
# Un nouvel article sur la branche v2, mis en ligne dans la foulée (toutou-article-matin et -soir).
#   deploy/article.sh transactionnel | informatif
# Sa propre copie (~/toutou-article) : ne gêne ni ~/Toutou ni la tâche de nuit (~/toutou-seo).
set -euo pipefail

TYPE=${1:?type attendu : transactionnel ou informatif}
REPO_URL=https://github.com/boutiqueambiancejapon-sketch/toutougourmet
WORK=/home/administrator/toutou-article
LOGS=/home/administrator/toutou-seo-logs/articles
LOCK=/home/administrator/.toutou-article.lock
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

# Questions posées à Milo sans article du site (60 jours, les plus fréquentes) : sujets pour l'article informatif.
sudo -n -u postgres psql -d toutou -At -c "SELECT count(*) || '× ' || min(question) FROM analytics.assistant_questions WHERE kind = 'ia' AND created_at > now() - interval '60 days' GROUP BY lower(regexp_replace(question, '[^[:alnum:]]+', ' ', 'g')) ORDER BY count(*) DESC, max(created_at) DESC LIMIT 25" > "$LOGS/milo-sujets.txt" 2>/dev/null || : > "$LOGS/milo-sujets.txt"
# Questions longues de la Search Console (assistants d'IA) : sujets d'articles ou de sections (2026-11-11).
sudo -n -u toutou bash -c 'cd /srv/toutou/current && set -a && . /srv/toutou/shared/.env && set +a && node_modules/.bin/tsx scripts/gsc-longues.ts' > "$LOGS/gsc-longues.txt" 2>/dev/null || : > "$LOGS/gsc-longues.txt"
BEFORE=$(git rev-parse HEAD)
claude -p "Type d'article aujourd'hui : $TYPE.

$(cat deploy/new-article-prompt.md)" --permission-mode auto --output-format text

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
    # Le soir, pas de mise à jour tout de suite : collision mémoire avec la fin du build (OOM 25 et 26/11).
    # Le timer toutou-deploy de 19 h 20 UTC s'en charge (accord écrit du propriétaire, 2026-11-28).
    if [[ "$TYPE" == "informatif" ]]; then
      echo "Mise en ligne par toutou-deploy.timer (prochaine heure, à :20)."
    else
      sudo -n systemctl start --no-block toutou-deploy.service || echo "Mise en ligne à la prochaine heure pile."
    fi
    exit 0
  fi
  git rebase --abort 2>/dev/null || true
  sleep $((i * 10))
done
echo "✗ Push impossible (conflit) : commit gardé sur la branche locale article de $WORK"
exit 1
