#!/usr/bin/env bash
# Contrôle automatique d'un article avant publication (~/docs/handover-redaction-seo-geo.md §17.2, 02/12/2026).
# Usage : scripts/lint-redaction.sh fichier.mdx [...]. Code 1 si un défaut BLOQUANT est trouvé (liste sur la sortie).
set -uo pipefail
bad=0
for F in "$@"; do
  hit() { local n; n=$(grep -nP "$2" "$F" | grep -vP '^[0-9]+:\s+- "' | head -3); [[ -n "$n" ]] && { echo "✗ $F · $1"; echo "$n" | sed 's/^/    /'; bad=1; }; }
  hit "tiret cadratin ou demi-cadratin" '—|–'
  hit "titre ou intertitre en « ce que / ce qui »" '(?i)^(title: "|#{1,4} )(ce que|ce qu.|ce qui|ce dont)\b'
  hit "« ce que / ce qui » dans le titre ou la description" '(?i)^(title|description): .*\b(ce que|ce qui|ce qu.il faut savoir|tout savoir|découvrez|voici)\b'
  hit "coulisses de production" '(?i)recherches? mensuelles?|volume de recherche|mots?[- ]cl[ée]s?|longue tra[iî]ne|\bSERP\b|les internautes recherchent|Search Console|Semrush|Ahrefs'
  hit "faux test" '(?i)nous avons test[ée]|notre test|test[ée]s? et approuv'
  hit "caractères d'IA" '→|≈|✓|✅|🚀|💡'
  n=$(grep -oiP "c.est (important|ce qui compte)|ça compte|plus qu.un(e)? (simple )?|plutôt que de simplement|ajoute une (nouvelle )?couche|en pratique|concrètement|dans les faits|pas seulement .{1,60} mais|non seulement|il ne s.agit pas de|en résumé|à l.avenir" "$F" | wc -l)
  (( n > 3 )) && { echo "✗ $F · $n tics de 2026 (au plus 3)"; bad=1; }
done
exit $bad
