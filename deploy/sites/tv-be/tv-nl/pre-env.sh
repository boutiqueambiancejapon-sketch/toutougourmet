#!/usr/bin/env bash
# Site tv-nl : niche tv-be en nl ; posé avant installer.sh, qui ne remplace jamais une clé déjà présente.
set -euo pipefail
install -d -o administrator -g sites -m 750 /srv/sites/tv-nl /srv/sites/tv-nl/releases
install -d -o administrator -g sites -m 755 /srv/sites/tv-nl/shared
E=/srv/sites/tv-nl/shared/.env; [[ -f $E ]] || install -o administrator -g sites -m 640 /dev/null $E
for kv in NEXT_PUBLIC_SITE=tv-be NEXT_PUBLIC_LANGUE=nl NEXT_PUBLIC_AUTRE_LANGUE_URL=https://quelle-tv-choisir.be STAGING=0; do grep -q "^${kv%%=*}=" $E || echo "$kv" >> $E; done
