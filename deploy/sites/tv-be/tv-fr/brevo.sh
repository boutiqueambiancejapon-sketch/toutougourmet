#!/usr/bin/env bash
# E-mails de Quelle TV choisir chez Brevo, comme pour meilleur-videoprojecteur.fr (08/12/2026). Généré par lancer-site.sh le 2026-12-14.
# Session principale, APRÈS installer.sh : sudo bash deploy/lancement/tv-fr/brevo.sh
# Idempotent. 1) domaine quelle-tv-choisir.be ajouté à Brevo ; 2) enregistrements DNS donnés par Brevo posés dans Cloudflare
# (~/Toutou/deploy/dns.sh, sauvegarde de la zone avant chaque ajout, DMARC existant gardé) ; 3) authentification ;
# 4) expéditeur bonjour@quelle-tv-choisir.be ; 5) liste « Quelle TV choisir ». La clé Brevo est lue dans le .env du site, jamais affichée.
# N'envoie aucun e-mail : l'envoi réel reste coupé (ALERTES_ENVOI=0) jusqu'au « envoie » du propriétaire.
set -euo pipefail
[[ $EUID -eq 0 ]] || { echo "À lancer avec sudo."; exit 1; }
DOMAINE=quelle-tv-choisir.be; NOM='Quelle TV choisir'; EMAIL=bonjour@quelle-tv-choisir.be
DNS=/home/administrator/Toutou/deploy/dns.sh
K=$(grep -m1 '^BREVO_API_KEY=' /srv/sites/tv-fr/shared/.env | cut -d= -f2-)
[[ -n "$K" ]] || { echo "BREVO_API_KEY absent du .env de tv-fr (lancer installer.sh d'abord)"; exit 1; }
api() { curl -s -H "api-key: $K" -H 'accept: application/json' -H 'content-type: application/json' "$@"; }
champ() { python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('$1','') if isinstance(d,dict) else '')"; }

echo "1. domaine $DOMAINE chez Brevo"
D=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE")
if [[ -z "$(champ domain <<<"$D")" ]]; then
  api -X POST https://api.brevo.com/v3/senders/domains -d "{\"name\":\"$DOMAINE\"}" >/dev/null
  D=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE"); echo "  [fait]      domaine ajouté"
else echo "  [déjà fait] domaine présent"; fi

echo "2. enregistrements DNS (Cloudflare, zone $DOMAINE)"
python3 -c '
import json,sys
d=json.load(sys.stdin)
for r in (d.get("dns_records") or {}).values():
    if isinstance(r,dict) and r.get("type") and r.get("host_name") and r.get("value"):
        print(r["type"], r["host_name"], r["value"], sep="\t")' <<<"$D" | while IFS=$'\t' read -r T H V; do
  NOMDNS=$([[ "$H" == "@" ]] && echo "$DOMAINE" || echo "$H.$DOMAINE")
  if [[ "$T" == TXT && "$H" == _dmarc ]] && bash "$DNS" lister --zone="$DOMAINE" | grep -q "^TXT *_dmarc\.$DOMAINE "; then
    echo "  [déjà fait] DMARC présent : gardé"; continue; fi
  bash "$DNS" ajouter "$T" "$NOMDNS" "$V" --zone="$DOMAINE" --appliquer | sed 's/^/  /'
done

echo "3. authentification"
for i in $(seq 1 12); do
  api -X PUT "https://api.brevo.com/v3/senders/domains/$DOMAINE/authenticate" >/dev/null || true
  A=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE" | champ authenticated)
  [[ "$A" == True ]] && break
  sleep 20
done
if [[ "$A" == True ]]; then echo "  [fait]      domaine authentifié"
else echo "  [en attente] DNS en cours de propagation : relancer ce script dans 15 minutes"; exit 3; fi

echo "4. expéditeur $EMAIL"
if api https://api.brevo.com/v3/senders | grep -q "\"$EMAIL\""; then echo "  [déjà fait] expéditeur présent"
else api -X POST https://api.brevo.com/v3/senders -d "{\"name\":\"$NOM\",\"email\":\"$EMAIL\"}" >/dev/null; echo "  [fait]      expéditeur créé"; fi

echo "5. liste « $NOM »"
ID=$(api 'https://api.brevo.com/v3/contacts/lists?limit=50' | NOM="$NOM" python3 -c 'import json,os,sys; d=json.load(sys.stdin); print(next((str(l["id"]) for l in d.get("lists",[]) if l["name"]==os.environ["NOM"]),""))')
if [[ -z "$ID" ]]; then
  DOSSIER=$(api 'https://api.brevo.com/v3/contacts/folders?limit=1' | python3 -c 'import json,sys; print(json.load(sys.stdin)["folders"][0]["id"])')
  ID=$(api -X POST https://api.brevo.com/v3/contacts/lists -d "{\"name\":\"$NOM\",\"folderId\":$DOSSIER}" | champ id)
  echo "  [fait]      liste créée : n° $ID"
else echo "  [déjà fait] liste n° $ID"; fi
echo "À écrire par le moteur dans niches/tv-fr/email.ts : adresse: '$EMAIL', listeBrevo: $ID"
