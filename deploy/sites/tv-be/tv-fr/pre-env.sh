#!/usr/bin/env bash
# Site tv-fr : niche tv-be en fr ; posé avant installer.sh, qui ne remplace jamais une clé déjà présente.
set -euo pipefail
install -d -o administrator -g sites -m 750 /srv/sites/tv-fr /srv/sites/tv-fr/releases
install -d -o administrator -g sites -m 755 /srv/sites/tv-fr/shared
E=/srv/sites/tv-fr/shared/.env; [[ -f $E ]] || install -o administrator -g sites -m 640 /dev/null $E
for kv in NEXT_PUBLIC_SITE=tv-be NEXT_PUBLIC_LANGUE=fr NEXT_PUBLIC_AUTRE_LANGUE_URL=https://welke-tv-kiezen.be STAGING=0; do grep -q "^${kv%%=*}=" $E || echo "$kv" >> $E; done
