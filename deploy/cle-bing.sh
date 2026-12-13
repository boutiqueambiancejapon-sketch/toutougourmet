#!/usr/bin/env bash
# Dépose la clé API Bing Webmaster Tools du propriétaire sur le serveur, après l'avoir testée.
# La clé n'est jamais affichée ni écrite dans l'historique. Lancer : bash ~/Toutou/deploy/cle-bing.sh
# Stockage : ~/.config/toutou/bing.env (BING_WEBMASTER_API_KEY), lisible par administrator seul.
set -euo pipefail
read -rsp "Colle la clé API Bing (seulement la clé) puis Entrée : " K; echo
K=$(printf '%s' "$K" | tr -d '[:space:]')
[[ ${#K} -ge 20 ]] || { echo "Ça ne ressemble pas à une clé seule. Recommence en copiant uniquement la clé."; exit 1; }
R=$(curl -s -m 20 "https://ssl.bing.com/webmaster/api.svc/json/GetUserSites?apikey=$K")
if ! grep -q '"d"' <<<"$R"; then echo "✗ Bing refuse cette clé : rien n'est enregistré."; exit 1; fi
N=$(grep -o '"Url"' <<<"$R" | wc -l)
umask 077
mkdir -p ~/.config/toutou
printf 'BING_WEBMASTER_API_KEY=%s\n' "$K" > ~/.config/toutou/bing.env
chmod 600 ~/.config/toutou/bing.env
echo "✓ Clé valide ($N site(s) déjà dans ton compte Bing), enregistrée sur le serveur."
