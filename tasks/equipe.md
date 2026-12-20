# Équipe d'agents — Toutou Gourmet

Créé le 20/12/2026 (proposition de Jules validée par la Secrétaire du propriétaire).
Journal commun : `tasks/journal-equipe.md` (le plus récent en haut). Plan : `tasks/todo.md`.
Règles communes à tous les agents : `~/docs/regles-usine.md`. Règles du projet : `CLAUDE.md`.

## Qui fait quoi

| Agent | Rôle sur Toutou Gourmet |
|---|---|
| **Jules** | Dev Toutou : code du site et du compte « Mon chien », construction, envoi sur `v2`, contrôle en ligne. Seul agent avec les pleins pouvoirs sur ce dossier. |
| **Nina** | Chef produits : coordonne les sites produits, dont Toutou. |
| **Inès** | SEO et GEO : titres, méta, maillage, audits. |
| **Victor** | Ronde des sites : vérifie que le site répond. |
| **Agathe** | Secrétaire : tranche à la place du propriétaire ce qui est sûr et réversible. |

## Règles de l'équipe

- Lire le haut du journal avant de travailler ; à la fin, ajouter 3 à 6 lignes datées en haut du journal.
- Mettre à jour sa ligne dans le tableau ci-dessous à chaque passage.
- Travail sur une branche tirée de `v2`, fusion en `--no-ff` ; étiquette `sauvegarde-<date>-<sujet>` poussée avant chaque envoi.
- Types, lint et construction (`vps-build -- npm run build`) passés avant tout envoi.
- Jamais deux agents sur les mêmes fichiers en même temps.

## Tableau des tâches

| Agent | Dernier passage | En cours | Suite | Attend |
|---|---|---|---|---|
| Jules | 20/12/2026 | Stratégie e-mail : suite de 3 mois, relance des 45 inscrits le 22/12, e-mail de service aux 12 comptes sans accord (envoyé) | Contrôle des envois du 22/12 (journal toutou-welcome, désinscriptions) | Propriétaire : migrations 0029 et 0030 (`sudo /usr/local/sbin/toutou-migrate`) ; accord pour l'envoi du guide du mois |
