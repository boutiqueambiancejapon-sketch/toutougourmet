---
name: deployer
description: Mettre en ligne Toutou Gourmet sur le VPS (branche v2, build par la file vps-build, toutou-deploy.service, migrations Drizzle, scripts avec l'environnement de prod). À charger avant toute mise en ligne, migration de base ou lancement de script de prod.
---

# Mettre Toutou Gourmet en ligne

Le code vit sur le VPS et la prod se construit sur place. GitHub garde seulement une copie publique, donc aucune session cloud ne pousse sur ce dépôt.

## Étapes

1. Partir d'une branche tirée de `v2`. Faire les modifications, puis lancer `npx tsc --noEmit` et le lint des fichiers touchés.
2. Construire avec `NODE_OPTIONS=--max-old-space-size=4096 vps-build -- npm run build`. Tout build et tout `npm ci` passent par `vps-build -- <commande>` : c'est la file d'attente commune du serveur, qui fait passer un seul build à la fois avec une mémoire bornée. Elle attend seule son tour ; inutile de chercher avec `ps` si un autre build tourne. Après 3 échecs dans l'heure, elle refuse : corriger avant de relancer.
3. Commit (Conventional Commits en anglais), puis `git checkout v2 && git pull origin v2`, `git merge --no-ff <branche>`, `git push -u origin v2`.
4. Lancer `sudo systemctl start toutou-deploy.service`, puis vérifier que `sudo readlink -f /srv/toutou/current` finit par le hash de `HEAD`.
5. Après un changement de schéma Drizzle, lancer `sudo /usr/local/sbin/toutou-migrate` après le push. Une table du schéma `analytics` se crée à la main (propriétaire `toutou`) et s'ajoute à `db/analytics.sql`.

Un changement risqué (dépendances, config Next, montée de version) passe par une branche dédiée et une PR, pas par une fusion directe.

## Outils de prod

- Script avec l'environnement de prod : `sudo -n -u toutou bash -c 'cd /srv/toutou/current && set -a && . /srv/toutou/shared/.env && set +a && node_modules/.bin/tsx scripts/X.ts'`. Ne jamais afficher le contenu du `.env`.
- Base : `sudo -n -u postgres psql -d toutou`.
- Tâches planifiées : fichiers systemd dans `deploy/` (articles 7 h et 20 h, réécriture de nuit, import Maxi Zoo, IndexNow, purge, e-mails, alertes, déploiement).
- Un script shell de déploiement s'écrit dans un fichier et se lance avec `bash -euo pipefail`.

## Vérifier avant d'annoncer

Ouvrir la page en ligne, faire une capture à 390 px, et vérifier que `curl -s https://www.toutou-gourmet.com/<page>` renvoie le H1 et le premier paragraphe sans JavaScript.
