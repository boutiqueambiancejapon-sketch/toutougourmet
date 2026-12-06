#!/usr/bin/env bash
# Publication programmée (propriétaire, 06/12/2026) : article « Meilleur voyant : que valent vraiment les avis ? » le 9/12.
set -euo pipefail
cd /home/administrator/sites-writing/voyance-fiable
git fetch -q origin claude/setup-nextjs-apple-guide-En4gb
git checkout -q -B writing origin/claude/setup-nextjs-apple-guide-En4gb
f=content/articles/voyance/2026-12-09-meilleur-voyant-avis.mdx
grep -q '^draft: true' "$f" || { echo "déjà publié"; exit 0; }
sed -i '/^draft: true$/d' "$f"
git -c user.name=boutiqueambiancejapon-sketch -c user.email=boutiqueambiancejapon-sketch@users.noreply.github.com commit -qm "content(voyance): publish meilleur-voyant-avis" -- "$f"
git push -q origin HEAD:claude/setup-nextjs-apple-guide-En4gb
sudo -n systemctl start site-deploy@voyance-fiable.service
