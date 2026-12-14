#!/usr/bin/env bash
# Installation serveur de Quelle TV choisir (quelle-tv-choisir.be). Généré par scripts/usine/lancer-site.sh le 2026-12-14.
# À lancer par la session principale : sudo bash deploy/lancement/tv-fr/installer.sh   (depuis le dépôt du moteur)
# Idempotent : chaque étape vérifie avant d'agir. N'affiche jamais un secret : les réglages communs passent d'un .env à
# l'autre par grep, sans écho. Ne fait rien sur le DNS ni sur Brevo (voir le récapitulatif de lancer-site.sh).
set -euo pipefail
[[ $EUID -eq 0 ]] || { echo "À lancer avec sudo."; exit 1; }
SITE=tv-fr; DOMAINE=quelle-tv-choisir.be; PORT=3221; BASE=tvfr; PREFIXE=tv-fr; REF=literie; BRANCHE=claude/setup-nextjs-apple-guide-En4gb
ICI=$(cd "$(dirname "$0")" && pwd); DEPOT=/home/administrator/sites-src/robot-tondeuse
CONF=/home/administrator/Toutou/deploy/sites/sites.conf
ok() { printf '  [fait]      %s\n' "$*"; }; deja() { printf '  [déjà fait] %s\n' "$*"; }

echo "1. sites.conf"
if awk -v n="$SITE" '$1==n{f=1} END{exit !f}' "$CONF"; then deja "ligne $SITE"
else printf '%-16s %-47s %-6s %s\n' "$SITE" robot-tondeuse "$PORT" "$BRANCHE" >> "$CONF"; ok "ligne $SITE port $PORT"; fi

echo "2. dossiers et .env partagé"
install -d -o administrator -g sites -m 750 /srv/sites/$SITE /srv/sites/$SITE/releases
install -d -o administrator -g sites -m 755 /srv/sites/$SITE/shared
ENV=/srv/sites/$SITE/shared/.env; REFENV=/srv/sites/$REF/shared/.env
[[ -f $ENV ]] || { install -o administrator -g sites -m 640 /dev/null "$ENV"; ok ".env créé"; }
a_cle() { grep -q "^$1=" "$ENV"; }
pose() { a_cle "$1" && return 0; printf '%s=%s\n' "$1" "$2" >> "$ENV"; ok "$1 posé"; }
copie() { a_cle "$1" && return 0; if grep -m1 "^$1=" "$REFENV" >> "$ENV"; then ok "$1 copié de $REF"; else echo "  [absent]    $1 absent chez $REF"; fi; }
pose PORT "$PORT"
pose NEXT_PUBLIC_SITE "$SITE"
pose NEXT_PUBLIC_SITE_URL "https://$DOMAINE"
pose DATABASE_URL "postgresql:///$BASE?host=/var/run/postgresql"
pose GSC_SITE "sc-domain:$DOMAINE"
pose AUDIT_ORIGIN "https://$DOMAINE"
pose RELEASES_DIR "/srv/sites/$SITE/releases"
pose STAGING 1
pose ALERTES_ENVOI 0
a_cle DASHBOARD_AUTH_SECRET || pose DASHBOARD_AUTH_SECRET "$(openssl rand -hex 32)"
a_cle ALERTES_JETON || pose ALERTES_JETON "$(openssl rand -hex 24)"
# Réglages communs : Search Console, Brevo, Amazon (étiquette du site de référence tant que le propriétaire n'en a pas
# créé une pour ce site), autres marqueurs partenaires, tableau de bord.
for k in GSC_KEY_FILE BREVO_API_KEY AMAZON_PARTNER_TAG NEXT_PUBLIC_AMAZON_TAG AMAZON_CREATORS_ID AMAZON_CREATORS_SECRET \
         CRUX_API_KEY ANALYTICS_IGNORED_IPS GEOIP_DB DASHBOARD_PASSWORD DASHBOARD_SSO_SECRET \
         $(grep -oE '^(AWIN|FNAC|CDISCOUNT|DASHBOARD)_[A-Z_0-9]+' "$REFENV" | grep -v '^DASHBOARD_AUTH_SECRET$' | sort -u); do
  copie "$k"
done
chown administrator:sites "$ENV"; chmod 640 "$ENV"

echo "3. base PostgreSQL $BASE"
pg() { sudo -n -u postgres psql -X -q -v ON_ERROR_STOP=1 "$@"; }
pg -d postgres -Atc "select 1 from pg_roles where rolname='$BASE'" | grep -q 1 || { pg -d postgres -c "CREATE ROLE $BASE NOLOGIN"; pg -d postgres -c "GRANT $BASE TO sites"; ok "rôle $BASE"; }
if pg -d postgres -Atc "select 1 from pg_database where datname='$BASE'" | grep -q 1; then deja "base $BASE"
else pg -d postgres -c "CREATE DATABASE $BASE OWNER $BASE"; pg -d postgres -c "REVOKE CONNECT ON DATABASE $BASE FROM PUBLIC; GRANT CONNECT ON DATABASE $BASE TO $BASE"; ok "base $BASE"; fi
for f in analytics alertes dashboard-login; do
  sed -E "s/\bqrt\b/$BASE/g" "$DEPOT/db/$f.sql" | pg -d "$BASE" -f - && ok "db/$f.sql joué (idempotent)"
done

echo "4. services"
for u in "$PREFIXE"-ingest.service "$PREFIXE"-ingest.timer "$PREFIXE"-seo-collect.service "$PREFIXE"-seo-collect.timer; do
  if [[ -f /etc/systemd/system/$u ]]; then deja "$u (gardé tel quel)"; else install -m 644 "$ICI/$u" /etc/systemd/system/; ok "$u"; fi
done
D=/etc/systemd/system/$PREFIXE-seo-collect.service.d
[[ -f $D/safeguard.conf ]] || { install -d "$D"; printf '# Safeguard : tâche de fond, dans background.slice.\n[Service]\nSlice=background.slice\nOOMScoreAdjust=300\n' > "$D/safeguard.conf"; ok "safeguard de la collecte"; }
systemctl daemon-reload
systemctl enable --quiet "site@$SITE" "site-deploy@$SITE.timer" "$PREFIXE-ingest.timer" "$PREFIXE-seo-collect.timer"
systemctl start "site-deploy@$SITE.timer" "$PREFIXE-ingest.timer" "$PREFIXE-seo-collect.timer"
ok "site@$SITE, site-deploy@$SITE.timer, $PREFIXE-ingest.timer, $PREFIXE-seo-collect.timer activés"

echo "5. Caddy"
if grep -qE "^$DOMAINE \{" /etc/caddy/Caddyfile /etc/caddy/usine/*.caddy 2>/dev/null; then deja "bloc $DOMAINE (gardé tel quel)"
else
  install -m 644 "$ICI/$SITE.caddy" /etc/caddy/usine/$SITE.caddy
  if caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; then systemctl reload caddy; ok "bloc $DOMAINE (noindex) et Caddy rechargé"
  else rm -f /etc/caddy/usine/$SITE.caddy; echo "  [ÉCHEC]     configuration Caddy refusée : bloc retiré, rien rechargé"; exit 1; fi
fi

echo "6. première mise en ligne (si le site n'a pas encore de version)"
if [[ -L /srv/sites/$SITE/current ]]; then deja "version en ligne : $(basename "$(readlink -f /srv/sites/$SITE/current)")"
else echo "  lancer : sudo systemctl start site-deploy@$SITE.service   (construit, contrôle, démarre site@$SITE)"; fi
echo "Terminé. Relancer scripts/usine/lancer-site.sh $SITE $DOMAINE --dry-run pour voir l'état."
