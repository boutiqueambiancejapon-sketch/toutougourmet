# V2 Toutou Gourmet — plan par lots

Point au 2026-11-03 : voir la section « Reste à faire » en bas. Les cases cochées ce jour l'ont été après vérification sur le site en ligne (ou sur `release/scanner-garde` pour le scanner et la fiche de garde).

Branche de travail : `v2` (créée depuis `claude/toutou-gourmet-setup-3mRbP`).
La V1 reste en production pendant toute la construction. Préversion sur le VPS : https://toutou.85-190-127-13.sslip.io (`deploy/preview.sh`).
Référence visuelle : prototype navigable https://claude.ai/artifact/JP6w3gr8vX4UGCQrZDkj8D

## Principes d'infra (previews Vercel, prod sur VPS one.com — voir deploy/README.md)

> Mise à jour 2026-11-01 : la base de prod sera le PostgreSQL du VPS (Neon abandonné). Kit de déploiement dans `deploy/`.

- Mode de travail : le serveur est la source (Claude Code sur le VPS, Remote Control depuis l'iPhone), GitHub garde une copie. Voir DECISIONS.md.
- Previews : adresse de préversion publique sur le VPS (protégée, `noindex`) ; Vercel continue de construire les branches poussées sur GitHub, en option.
- Prod : VPS one.com, Caddy + systemd + PostgreSQL local + cron (`deploy/`).
- Base : PostgreSQL du VPS. Accès via Drizzle uniquement.
- Auth : Better Auth, mots de passe hachés dans notre base. Aucun fournisseur d'auth tiers.
- Photos : stockage objet compatible S3 en UE (R2 ou Object Storage). Compression sharp côté serveur.
- Mails : Brevo SMTP.
- Tâches récurrentes : cron sur le VPS.
- Interdit : Vercel KV, Vercel Blob, Edge Config, Vercel Cron, Supabase ou tout service propre à un hébergeur.

## Lot 0 — Fondations

- [x] Brancher la preview Vercel sur `v2` (automatique, URL stable : toutougourmet-git-v2-boutiqueambiancejapon-sketchs-projects.vercel.app)
- [x] Mettre `CLAUDE.md` à jour pour la V2 (multilingue, Vercel puis VPS, règles de push)
- [x] Tokens de design V2 dans `globals.css` (palette V1 épurée, emojis conservés) — 2026-11-01, voir `docs/01-branding.md`
- [x] Structure multilingue : FR à la racine (URLs actuelles inchangées), EN sous `/en` — 2026-11-01 : groupes de routes `app/(fr)` et `app/(en)`, sans next-intl ni proxy (raisons dans DECISIONS.md). `/en` en noindex jusqu'au lot 8
- [x] Vérifier qu'aucune URL V1 indexée ne change (export sitemap V1 vs V2)

## Lot 1 — SEO et gabarits (réordonné le 2026-11-01 : le maillage du lot 3 remonte ici)

Règles : aucune URL existante ne change (788 adresses) ; les pages race existantes sont enrichies sur place, pas de pages « [race] peut-il manger [X] » (guide SEO §6.4). Le design (header, footer, barre d'onglets mobile) se construit avec les gabarits, façon prototype.

- [ ] Miniatures de partage façon YouTube (next/og, 1200×630) : article, race, catégorie, outil, accueil.
  - [x] Articles (modèle A1, 2026-11-01) : `app/(fr)/chien/[category]/[slug]/opengraph-image.tsx` + `lib/og/`, JPEG ~65 Ko, champs frontmatter `ogTitle`, `verdict` (oui / moderation / danger), `verdictNote` ; pilotes : poires, chocolat
  - [ ] Remplir `ogTitle` / `verdict` / `verdictNote` sur les articles (consigne à ajouter à la tâche des 2 articles/jour) ; alt par article (`generateImageMetadata`) ; miniatures race, catégorie, outil, accueil Titre court en Fraunces, badge verdict (oui / attention / danger), ton de la catégorie, illustration du manifest, logo. 3 modèles sur `chien-peut-manger-poires`, choix du propriétaire, puis généralisation (corrige au passage l'OG cassé de l'accueil)
- [x] Gabarit article : TL;DR, StatRow, tableau par gabarit avec races (composant `SizeTable`), « Que faire si… », FAQ + JSON-LD, liens d'entités
  - [x] `SizeTable` / `SizeRow`, `WhatToDo` / `Step`, `PoisonCenters`, FAQ V2, TL;DR V2, JSON-LD FAQ nettoyé (2 157 questions, 356 articles) — 2026-11-01, pilote : `chien-peut-manger-poires`
  - [ ] StatRow V2, liens d'entités, en-tête d'article (catégorie, date, relecture) et sommaire façon prototype
  - [ ] Migrer les articles déjà réécrits (`CompareTable` → `SizeTable`) par lots
- [x] Gabarit race appliqué aux 58 pages `/chien/race/*` existantes (section « Que peut manger un [race] et que doit-il éviter ? ») + hub `/chien/race`
- [ ] Pages catégories `/chien/[category]` transformées en pages piliers (8 piliers) + hub Outils
- [x] Pages outils en V2 (2026-11-02) : gabarit commun `components/outils/ToolPage.tsx` (fil d'Ariane, H1, outil au-dessus de la ligne de flottaison, « Comment on calcule » sourcé, FAQ, autres outils en lignes) ; calculateurs au style `RationQuick` ; après chaque résultat « Garder ce résultat » (e-mail → `/api/contact`), suite logique, au plus un lien partenaire justifié ; ration et mini-outil d'accueil sur la même fonction `computeRation` ; hub `/outils` en liste de questions
- [ ] Maillage par entités (aliment, race, problème de santé) automatique entre articles
- [x] Header, footer, navigation mobile façon app (barre d'onglets en bas sur mobile)
- [x] Home V2
- [x] Technique : robots en double sur la 404 (`noindex` + `index, follow`), `robots.txt` à nettoyer, description de l'accueil (Petty Well remplacé par Ultra Premium Direct, « chien & chat »)
- [ ] À décider avec le propriétaire : doublon de catégories `alimentation` (8 articles) / `alimentation-quotidienne` (124) — fusion = redirections 301, risque SEO
- [ ] Pilote SEO : 10 pages enrichies, hub Chiot, 1 hub race, groupe témoin Search Console

## Lot 2 — Outils sans compte

- [x] Calculateur de ration (RER × facteur d'activité × 0,9 si castré ; chiot 2,5 ou 3,0 avant 4 mois)
- [x] Âge humain (formule UCSD 16·ln(âge)+31) + carte partageable
- [ ] « Il a mangé quoi ? » : niveau de risque + renvoi vers l'article et les centres antipoison
- [x] Fiche de garde, version sans compte (générée, partageable par lien, non stockée)

## Lot 3 — Hubs et maillage

- Remonté dans le lot 1 (2026-11-01).

## Lot 4 — Comptes

- [x] PostgreSQL du VPS + Drizzle (schéma user, session, dog, weight_log)
- [x] Better Auth (mail + mot de passe, vérification mail, mot de passe oublié via Brevo)
- [x] Profil chien (race, âge, poids, activité, castration) qui personnalise articles et outils
- [x] CTA création de compte aux points de friction (CRO)

Fondations (branche `feat/accounts`, non fusionnée tant que le lot n'est pas validé) :
1. Dépendances `drizzle-orm`, `drizzle-kit`, `better-auth` ; schéma Postgres `app` ; migrations `db/migrations/`
2. Better Auth : e-mail + mot de passe, vérification et mot de passe oublié par Brevo transactionnel, limite de tentatives en base
3. Pages `/compte/*` (noindex, hors sitemap) : inscription, connexion, mot de passe oublié, tableau de bord, chien (ajout, édition, pesées)
4. `/outils/ration` pré-rempli avec le premier chien du compte (sans toucher au pré-remplissage par URL)
5. Points d'entrée : lien compte dans l'en-tête V2, lien sous `KeepResult`
6. `deploy/README.md` : variables et migration
7. [x] RGPD : suppression du compte (mot de passe, cascade, e-mail de confirmation), export JSON, section « Ton compte » de la politique de confidentialité
8. [x] Purge des comptes non confirmés après 30 jours : `scripts/purge-unverified.mjs` (sans minuterie pour l'instant)
9. [x] Expéditeur `bonjour@toutou-gourmet.com`, pied d'e-mail vers le formulaire de contact
10. [ ] Avant la mise en ligne : variables dans `/srv/toutou/shared/.env`, migration sur `toutou`, test d'un vrai envoi Brevo, décider d'une minuterie pour la purge
11. [ ] Plus tard : changement de prénom et d'adresse e-mail depuis `/compte` (aujourd'hui par le formulaire de contact)

## Lot 5 — Photos

- [ ] Upload → sharp (WebP, 1600 px max) → stockage objet S3 en UE
- [ ] Photos de garde temporaires (durée affichée à l'upload) + purge par cron sur le VPS
- [ ] Album croissance durable

## Lot 6 — IA (compte obligatoire, quotas)

- [x] Scanner d'étiquette : l'IA lit l'étiquette, notre algorithme calcule le score ; cache par EAN (branche `feat/scanner`, 2026-11-02)
- [x] Scanner : outil de relecture des fiches (`reviewed`) et des signalements, relance des lectures douteuses sur un modèle plus fort
- [ ] Assistant : mention claire qu'il s'agit d'une IA (AI Act)
- [ ] Quotas : gratuit 5 analyses + 20 messages/mois ; Premium 10 analyses (décision 2026-11-02) + 300 messages (30/jour)
- [x] Pages croquettes indexables générées depuis les analyses en cache (pages et sitemap faits, indexées seulement une fois relues)

## Lot 7 — Premium et monétisation

- [ ] Paiement (Premium 3,99 €/mois ou 29,99 €/an)
- [x] Cartes d'offres partenaires contextuelles (affiliation)

## Lot 8 — International

- [ ] EN : pages piliers, outils, hubs race prioritaires
- [ ] hreflang, sitemap par langue

## Tableau de bord maison (feu vert 2026-11-02)

Objectif : `dashboard.toutou-gourmet.com`, nos chiffres à nous (actions des visiteurs, robots d'IA, Brevo, tâche de nuit), visites lues dans Plausible.

- [x] 1. Actions des visiteurs : schéma `analytics` dans la base `toutou`, route `POST /api/e` (sans cookie, sans IP stockée, no-op sans `DATABASE_URL`), `track()` envoie aussi à `/api/e`
- [x] 2. Journaux Caddy en JSON vers journald ; `scripts/ingest-caddy-logs.mjs` (timer 15 min) classe robots IA (entraînement, recherche, lecture en direct), moteurs, outils SEO, humains, visiteurs envoyés par une IA ; IP gardée pour les robots seulement (détection des faux robots) ; rétention 180 j
- [x] 3. Page tableau de bord protégée (sous-domaine, DNS à ajouter chez le registraire)
- [x] 4. Brevo, tâche de nuit, Plausible Stats API, alertes

## Lot 9 — Bascule

- [ ] Recette complète sur la preview `v2`
- [ ] Merge `v2` → production, contrôle des redirections et de Search Console
- [x] VPS one.com prêt (Caddy 2.6.2, Node 22, PostgreSQL 18, ufw 22/80/443)
- [x] `setup-server.sh`, deploy key, premier build sur le VPS (2026-11-01, branche v2, HTTP 200 en local)
- [x] Mettre Caddy à jour (dépôt officiel) avant la bascule
- [x] Mode « serveur source » : Claude Code + `claude remote-control` en service sur le VPS, dépôt de travail avec droit d'écriture sur GitHub, adresse de préversion (étapes : `PROGRESS.md`, passation)
- [x] Tâche des 2 articles par jour déplacée sur le serveur, puis tâche planifiée cloud désactivée le même jour
- [x] Bascule DNS

## Reste à faire (point du 2026-11-03)

- [x] Mettre en ligne `release/scanner-garde` (friandises, copie Open Pet Food Facts, fiche de garde, SEO scanner) : 3 tables à créer par le propriétaire (journal du 2026-11-03).
- [ ] « Il a mangé quoi ? » (lot 2) : EN PAUSE (décision du propriétaire, 2026-11-03). Emplacements proposés : haut de /chien/urgences, page /outils/il-a-mange-quoi, liens rapides.
- [ ] Miniatures de partage par type de page (lot 1) : article, race, outil existent ; catégorie et accueil à vérifier.
- [ ] Maillage par entités automatique (lot 1) : articles liés en place ; encarts outils ajoutés la nuit ; liens aliment ↔ race ↔ santé à automatiser.
- [ ] Doublon de catégories `alimentation` / `alimentation-quotidienne` : décision du propriétaire (redirections 301).
- [ ] Pilote SEO et groupe témoin Search Console (lot 1).
- [ ] Photos (lot 5) : album croissance, photos de garde. Pas commencé (« plus tard » selon le propriétaire).
- [ ] Assistant IA (lot 6) et relance des lectures douteuses du scanner sur un modèle plus fort. Pas commencé.
- [ ] Paiement Premium (lot 7) : en attente, pas de Stripe pour l'instant (Premium gratuit).
- [ ] International (lot 8) : reporté, priorité à la France (décision du propriétaire, 2026-11-03). Pistes notées : langues en sous-dossiers + hreflang, offres partenaires par pays de livraison, Amazon Partenaires et animaleries en ligne pour les pays sans partenaire.
- [ ] Bascule, fin (lot 9) : fusionner `v2` dans la branche de prod GitHub (385 commits d'écart au 2026-11-03), repasser `DEPLOY_BRANCH`, fermer le projet Vercel (domaines à retirer par le propriétaire), racine `toutou-gourmet.com` vers le VPS.

## Fiche de garde (2026-11-03, `feat/fiche-garde`)

- [x] Page outil `/outils/fiche-de-garde`, formulaire sans compte, modèle vierge A4
- [x] Espace compte : fiches par chien, table `app.sitter_sheet`, export RGPD
- [x] Page du gardien `/garde/[jeton]` + PDF A4
- [x] Article `faire-garder-son-chien-vacances-alimentation`
- [ ] Fusion dans `v2`, migration en production (numéro à harmoniser avec `0005_opff_import`)
- [ ] Stripe (Premium payant) : code en préparation sur `feat/stripe-premium` (sans clé). Reporté par le propriétaire le 2026-11-03 : la clé limitée n'a pas pu être rangée. À reprendre : clé limitée (droits listés dans `docs/v2/stripe-plan.md`), puis `scripts/stripe-setup.ts`, webhook, essai à 0,50 €/jour.

## Rédaction des 5 sites sur le VPS (2026-11-04)

- [x] Consignes reprises des tâches cloud dans `deploy/sites/article-prompts/`
- [x] `write-articles.sh` + `site-articles.{service,timer}` : 1 article par site à la suite, alerte en cas d'échec
- [x] Essai réel de chaque site depuis le serveur, un à la fois
- [x] Couper chaque tâche cloud après son premier article réussi
- [x] Installer la minuterie (0 h 37) avant de couper la dernière tâche

## Réputation et partenaires (audit du 2026-11-04, ANNULÉ par le propriétaire le jour même)

Corrections non appliquées : ne pas les lancer sans nouvelle demande.

Rapport hors dépôt : `~/audits/audit-partenaires-2026-11-04.md`.

- [ ] Retirer les fausses étoiles et les bandeaux sans fondement
- [ ] Sortir Franklin et Dog Chef des recommandations sur les 4 pages maladie
- [ ] Retirer Fidelis des boutons tant que la rupture dure
- [ ] Sortir Dogfy des mises en avant et de la rotation des offres
- [ ] Corriger les chiffres, ajouter les rappels aux fiches, méthode de notation publiée

## Suivi des e-mails et nouvelles relances (2026-11-04)

- [x] Journal des envois et vue « qui reçoit quoi et quand » dans le tableau de bord (branche `feat/email-tracking`)
- [x] Calendrier sans compte : J0, J2 ration, J4 compte, J7 offre, J10 scanner
- [x] Compte sans chien : J1 et J4, arrêt dès qu'un chien est ajouté
- [ ] Textes et aperçus montrés au propriétaire avant tout envoi des nouveaux e-mails

## Ton V2 sur tout le site (2026-11-04)

- [x] File par pages les plus vues (`docs/tone-v2-queue.md`), consigne et script de lots (`deploy/tone-v2-batch.sh`)
- [ ] Premier lot relu avant de lancer la suite
- [ ] Toute la file traitée, puis retirer `deploy/citations-prompt.md` de la nuit

## Audit mobile (2026-11-04, branche `fix/audit-mobile`)

- [x] Comparatifs `franklin-vs-elmut`, `elmut-vs-dog-chef` : styles MDX rétablis
- [x] Résultat des outils sous l'en-tête après le calcul, focus, `prefers-reduced-motion`
- [x] `CompareTable` en cartes sur mobile, indication de défilement sur le tableau des marques
- [x] Urgences : gestes et antipoison sous l'encadré, bouton d'appel, ni image, ni résumé IA, ni offre
- [x] Boutons sur une ligne à 360 et 390 px (`/codes-promo`, `/codes-promo/dog-chef`, `/scanner`, `/outils/age`)
- [x] Guide une seule fois par page, ligne e-mail retirée des outils, Dog Chef sur le bilan
- [x] `--tabbar-h` à 76 px, onglets masqués sous le panneau du guide
- [x] Barre collante vérifiée sur les avis partenaires, lien vers les alternatives ailleurs, carte d'offre sur `/chien/marque`
- [x] Titres sans ponctuation orpheline, doses en une ligne par poids, cibles tactiles, défauts à 360 px, `SearchAction`, « Copier »
- [ ] Revoir sur un vrai iPhone : défilement et clavier après le calcul, bouton d'appel, panneau du guide, cartes de tableaux
- [ ] `viewport-fit=cover` : non posé, marges gauche et droite (paysage, encoche) à traiter d'abord
- [ ] Décider du sort de `/api/outils/email` et de `lib/tool-email.ts`, sans appelant depuis l'audit

## Scanner en une page et contrôle IA (branche `feat/scanner-ux`, 2026-11-04)

- [x] `/scanner` : bouton de scan, 2 cartes, 3 dernières fiches, contenu SEO et FAQ pliés
- [x] `/scanner/croquette`, `/scanner/friandise` : `noindex, follow`, trois onglets par adresse
- [x] Dates honnêtes, vrais comptes, mentions
- [x] `scripts/check-fiches-ai.ts`, `app.food_check`, carte du tableau de bord (modèle simulé seulement)
- [ ] Fusionner dans `v2`, `sudo /usr/local/sbin/toutou-migrate`, déployer
- [ ] Premier passage réel par le propriétaire (`--limit=5`, puis complet) : mesurer les jetons réels
- [ ] Recopier `deploy/toutou-opff-import.service` dans `/etc/systemd/system/`

## Connexion du tableau de bord (branche `feat/dashboard-login`, 2026-11-04)

- [x] Migration `0010_dashboard_login`, sessions, limites, journal, alertes (base jetable)
- [x] Page de connexion, second facteur, enrôlement, écran Sécurité, garde et proxy
- [x] Commande de secours `scripts/dashboard-2fa-reset.mjs`
- [ ] Fusionner dans `v2` (vérifier le numéro de migration si la PR #88 passe avant), déployer
- [ ] `sudo /usr/local/sbin/toutou-migrate`, poser les deux variables, relancer `toutou-web`
- [ ] Propriétaire : créer la clé Face ID sur l'iPhone, noter les codes, ajouter le trousseau
- [ ] Une fois la bascule éprouvée : retirer le code Basic de `proxy.ts` et `guard.ts`


## Scanner, pour plus tard (décidé le 2026-11-04, priorité actuelle : précision de la note)

- Formule payante proche de Yuka dans l'esprit : quelques scans gratuits, puis abonnement. Moment de la demande de paiement à décider.
- Écran de résultat : verdict franc en tête, deux raisons au plus, allergie du chien avant le verdict.
- Bouton principal « Scanner un autre produit ».
- Scan raté : proposer tout de suite la photo de l'étiquette.

## Prochain gros chantier : quatre barèmes pour le scanner (décision du propriétaire, 2026-11-05)

Croquettes et pâtées, friandises, compléments, huiles : chacun son barème. L'IA et notre analyse reconnaissent le type et lisent tout ce qui compte pour ce type. Le scan reste rapide : le travail se fait dans le barème, pas dans l'écran.

1. Jeu de référence : 40 à 60 vraies étiquettes réparties sur les 4 types, avec la note attendue d'un œil humain, pour mesurer chaque changement.
2. Reconnaissance du type : `typeImage` et `productKind`, règle sur le nom et la composition en secours. Mesurer les erreurs de type sur le jeu de référence.
3. Croquettes et pâtées : revoir ce qui fausse aujourd'hui (notes de 100/100, poids des protéines, calcium et phosphore absents, âge et gabarit du produit, fibres).
4. Friandises : reprendre le barème actuel avec le même jeu.
5. Compléments : formule proposée dans `~/audits/baremes-2026-11-05/`. Décision du 2026-11-05 : une note et « attention, ce n'est pas un conseil de vétérinaire », sans affichage à part. Aucune promesse de soin.
6. Huiles : à définir (espèce, taux d'EPA et de DHA, pureté, antioxydants, conservation).
7. Recalcul des fiches, classements mis à jour, méthode publiée pour chaque barème, compléments et huiles dans les classements. Maladies graves : toujours pas de classement par note.

Coût : lectures IA seulement sur le jeu de référence, demander avant de multiplier. D'ici là : compléments et huiles hors classements (`isSupplementName`), mais le scanner leur donne encore une note de friandise ou d'aliment.

## Fiches produit indexables et pages mères (plan du 2026-11-05)

Accord de principe du propriétaire, à confirmer sur maquette le 10 novembre. Rien n'entre dans Google avant son accord.

- [ ] Avant le 10/11, sur `feat/baremes` : protéger les fiches complétées contre les imports, rebrancher les notes partenaires écrites en dur, nettoyer les copies de travail d'agents.
- [ ] Avant le 10/11 : maquettes de la fiche, de la page mère et du glossaire `/chien/marque` ; recalcul à blanc avec les pâtées importées.
- [ ] 10/11 : classement final, décision sur les barèmes et les 48 fiches, accord sur les maquettes.
- [ ] Activer les barèmes : sauvegarde, interrupteur, déploiement, `--appliquer`, vérification.
- [ ] Adresses par type (`/croquettes`, `/patees`, `/friandises`, `/complements`, `/huiles`) avec redirections, adresses courtes, une page par recette (`recipeKey`). Type incertain : adresse actuelle et noindex.
- [ ] Modèle de fiche : titre et H1 « Marque + Modèle », phrases calculées, pour quel chien, 3 alternatives, FAQ, liens. Schema Product avec note éditoriale, sans `gtin13` pour les codes 205. Types distincts dans le barème et le texte.
- [ ] Nettoyer les marques (doublons, fiches sans marque). Glossaire de `/chien/marque` limité aux pages indexables.
- [ ] Pages mères : compléter les avis existants, créer Real Nature, Atavik, Eukanuba, Carnilove, Pedigree. Une page par marque, classement par type. Règle du calendrier : une seule page par produit.
- [ ] Test : 30 à 50 fiches croquettes et pâtées, plan du site, mesure 4 à 6 semaines dans la Search Console.
- [ ] Si le test est bon : passe du lundi (script, IA pour les seuls doutes, 10 fiches par semaine, résumé), puis friandises, puis compléments et huiles au compte-gouttes. Sinon : retour en noindex.

## Tableau de bord SEO (branche `feat/dashboard-seo`, 2026-11-21, maquette validée)

Maquette : https://maquette-10min.85-190-127-13.sslip.io/dashboard-seo/ (sources ~/drafts/dashboard-seo-v1).
Modulaire pour 10minlanguages et QRT : `lib/seo-dash/config.ts` (propre au site), `lib/seo-dash/server/*` (données),
`components/seo-dash/*` (vues). Chaque étape est déployée.

- [x] 0. Correctif 404 Googlebot : /apple-icon.svg et /images/brand/logo.webp
- [x] 1. Navigation : 7 onglets + Outils, barre iPhone, sélecteur de site, barre période + comparaison (URL), export CSV, détail page et requête, redirections
- [x] Collecte Search Console : `analytics.gsc_site_daily`, `gsc_page_daily`, `gsc_qp_daily` (jour × appareil), rattrapage depuis le 5 mars 2026, chaque nuit
- [x] 2. Aujourd'hui : tuiles + courbes, 5 actions (calcul déterministe, « fait » en base), anomalies
- [x] 3. Google : tous les blocs de la maquette, ancres fusionnées, comparaison sur un an seulement si les données existent
- [x] 4. Exploration : Googlebot et robots d'IA par type de page, codes, 404/5xx, jamais vues, délais publication → passage → affichage
- [~] 5. Technique : titres et descriptions, liens cassés et orphelines (graphe de liens chaque nuit), Core Web Vitals (web-vitals maison ; CrUX « À connecter » : clé du propriétaire)
- [x] 6. Revenus : visites → clics → clients estimés → €, objectif 5 000 €, ventes réelles du centre de contrôle
- [x] 7. Direct : vue en direct déplacée
- [x] 8. Contenu & notes : calendrier, notes manuelles + automatiques, pastilles sur toutes les courbes
- [x] 9. Filtre anti-robots des visiteurs (UA, cadence, balise JS absente), historique reclassé
- [x] 10. Inspection d'URL chaque nuit (≤ 2 000/jour, priorités), minuterie hors 7 h et 20 h

## Amazon à côté de Maxi Zoo (propriétaire, 28/11/2026)
« Remplacer tous les liens Amazon par les vrais, et proposer les mêmes produits que Maxi Zoo sur Amazon avec un petit message prix le plus bas. »
- [x] Table `app.food_amazon` (ASIN, titre, prix, prix au kilo, disponibilité, relevé) + migration.
- [x] `scripts/amazon-offres.ts` : API Amazon Creators (clés du coffre dans `/srv/toutou/shared/.env`), recherche marque + produit pour chaque fiche notée ≥ 55, fiche Amazon gardée seulement si titre = marque + produit et poids lisible ; même poids que Maxi Zoo d'abord. Relevé chaque nuit (Amazon impose des prix de moins de 24 h).
- [x] Fiche : bouton « Voir sur Amazon » (page exacte du produit, plus la recherche) à côté de Maxi Zoo, prix et prix au kilo datés ; « Prix le plus bas » sur le moins cher au kilo, seulement si les deux prix au kilo sont connus. Mention Partenaire Amazon et date/heure du prix.
- [x] Liens Amazon des articles (`data/health-picks.ts`, `os-poulet-chien-danger`) : page exacte du produit.
- 28/11 : en ligne. Relevé `toutou-amazon.timer` à 3 h 20 ; Amazon limite le débit des comptes à peu de ventes, le relevé attend et reprend (les fiches jamais relevées d'abord). Badge « Prix le plus bas » seulement pour deux sacs de même poids ; pas de prix au kilo pour un lot ou un poids douteux. Articles santé : 4 liens exacts (Renal, k/d, Cardiac, Gastrointestinal Low Fat) ; h/d et NeuroCare restent en recherche (introuvable ou indisponible).

## Chantier V3 : Toutou devient le carnet du chien (plan unique, 19/12/2026)

Objectif : plus de comptes actifs (16 comptes, 11 chiens aujourd'hui), plus de ventes Dog Chef (2-3/mois pour 24 clics), plus de revenu par 100 visites.
Chiffres de départ (30 j) : 6 567 pages vues, 160 clics marchands, 31 clics sur l'invitation compte pour 5 964 affichages, 21 scans sur 31 « introuvable ».

### Ce qu'on change partout (gabarit)
- Ordinateur : colonne de droite fixe sur toutes les pages publiques (profil du chien, scanner, alerte prix, Dog Chef quand le sujet s'y prête). Fini les pages centrées qui font « mobile ».
- Une seule FAQ par page, en bas. Pages plus courtes : réponse en haut, un bloc visuel par section.
- Chaque outil et chaque fonction du compte a sa page publique qui vise une recherche Google et s'utilise sans compte ; le compte sert à enregistrer.
- Dog Chef montré au bon moment : résultat du test, chien difficile, digestion, page « Dog Chef ou croquettes » par race, colonne de droite des pages croquettes.

### Écrans à valider (une seule validation, puis construction par lots)
| Écran | Maquette | État |
|---|---|---|
| Home réorganisée + mise en avant du compte et de Dog Chef | toutou-v3/da-home.html | à refaire avec le CRO compte |
| Page publique « compte gratuit » (ce que fait le compte) | à faire | à faire |
| Scanner en cascade (page publique + résultat, ordinateur) | toutou-v3/index.html#scanner | à refaire en vraie page |
| Boutique (rayon croquettes) | à faire | à faire |
| Fiche produit Maxi Zoo / Amazon + alerte prix | toutou-v3/index.html#fiche | à valider |
| Gabarits article, outil, hub de race, noms, promos, pas cher | toutou-v3/public.html | à valider |
| Espace compte (barre à gauche, carnet, famille, copains, garde, rappels, anniversaire, carte) | toutou-v3/compte.html | à valider |
| Guide PDF du mois | toutou-v3/guide-shiba-hiver.pdf | à valider |
| Secret santa canin, bibliothèque | toutou-v3/index.html | à valider |

### Validation du 19/12 (propriétaire)
Tout validé (« tout le reste ça va ») avec deux corrections faites le jour même :
- Home (toutou-v3/da-home.html) : plus de trou à gauche, le bloc « Crée le profil de ton chien » remonte sous les chiffres ; animations discrètes seulement (entrée du haut de page, chiffres qui défilent, survol des tuiles, onglets en fondu, bandeau qui brille une fois).
- Hub de race : ajouter la section « Tous nos articles sur le shiba inu » (articles longue traîne par race, groupés Alimentation, Santé, Éducation, Vie quotidienne : « Comment éduquer un shiba inu ? », « Quel est le poids idéal d'un shiba ? »…). Chaque race aura son arborescence d'articles.
- Barres de défilement grises bannies partout.

### Ordre de construction après validation
1. Gabarit avec colonne de droite + home + page compte gratuit. **En ligne le 19/12** (voir PROGRESS) ; reste : carte « Alerte prix » par e-mail (lot 2), hub de race refait (lot 4), retirer les pastilles « Bientôt » de /carnet-de-sante-chien quand le lot 3 ouvre rappels et carnet partagé.
2. Scanner en cascade + alertes prix Maxi Zoo / Amazon. **En ligne le 19/12** (voir PROGRESS) ; reste : envoi réel des alertes (accord du propriétaire), e-mail hebdo « promos », compte sans mot de passe (lien magique) avec le lot 3, remesure des « not_found » le 19/01.
3. Espace compte (profil, carnet, famille, rappels) et e-mails de rappel. **Lot 3 en ligne le 19/12** (coquille, accueil du chien, rappels et soins, carnet partagé, famille et maîtres). Reste : rappels e-mail à la personne qui a le chien ce jour-là, co-propriétaire sur l'accueil et les rappels.
   - Plan morceaux 4-5 (Jules, 19/12) : (4) table `app.dog_log` (0025), page `/compte/chien/<id>/carnet` (fil du jour, reste de la ration friandises comprises, « déjà donné », soins, membres), build + mise en ligne ; (5) tables `app.dog_member`, `app.dog_invite`, `app.dog_stay` (0026), accès partagé (`lib/server/dog-access.ts`), page `/compte/chien/<id>/famille` (rôles et droits, invitation WhatsApp/e-mail par lien, dog sitter limité dans le temps, semaine, adresses, tirage, classement des promenades), page d'invitation `/compte/rejoindre/<jeton>`, build + mise en ligne ; pastilles « Bientôt » retirées au fur et à mesure.
4. Pages publiques des outils, hubs de race, boutique.
5. Secret santa, anniversaire, copains, bibliothèque et guide du mois.
   - Plan lot 5 (Jules, 19/12, un morceau = une construction + une fusion dans v2) : (a) secret santa : tables `app.santa_group`, `app.santa_member` (0027), `/compte/secret-santa` (groupes, création), `/compte/secret-santa/<id>` (chiens, patte du tirage, liste d'envies avec liens Amazon par /go, invitations WhatsApp), `/secret-santa/<jeton>` (invitation hors Google, compte puis inscription du chien, profil créé s'il manque), page publique `/outils/secret-santa-chien` avec tirage sans compte. **Fait le 19/12.** (b) copains du chien (liste d'amis, invitation WhatsApp qui crée le profil du chien de l'invité) : table `app.dog_friend` (0028), `/compte/chien/<id>/copains`, lien `/copains/<jeton>`. **Fait le 19/12.** ; (c) anniversaire (e-mail J-7, page `/k/<prenom>` noindex, envies, livre d'or, recette de gâteau) : tables `app.dog_birthday`, `app.birthday_message` (0029). **Fusionné le 20/12, migration 0029 à passer.** (d) carte d'identité en image format story : `/compte/chien/<id>/carte`, image `/api/compte/chien/<id>/carte`. **Fusionné le 20/12.** (e) bibliothèque + guide PDF du mois (race la plus vue : spitz nain) : `/compte/bibliotheque`, PDF `/api/compte/bibliotheque/<id>`, table `app.guide_send` (0030), envoi `scripts/guide-du-mois.ts` (essai par défaut, `--envoi` après accord du propriétaire). **Fusionné le 20/12, migration 0030 à passer.**
Plus tard : Premium (vers 300 comptes actifs, CGV d'abord), espace vétérinaire en pilote gratuit.

### Déjà fait le 19/12
- Menu ordinateur sans « Marques », chevauchement grand écran corrigé.
- Titres Google de la boutique sans compteur (question + prix réel au kilo).

## Usage des outils du compte (branche `feat/usage-compte-20261229`, 29/12/2026)
Constat : 35 comptes, 31 chiens, 4 rappels santé (aucun vaccin), 1 anniversaire.
1. Tableau de bord : `/tableau-de-bord/conversions/usage-compte` (12 semaines, totaux, % des comptes avec chien par outil), comptes de test exclus.
2. Compte : bloc « Son prochain vaccin ? » puis antiparasitaire sur l'accueil du chien juste après sa création (date du maître, jamais de calendrier).
3. E-mails outils-j3 (rappels santé), outils-j10 (pesée), outils-j21 (anniversaire), outils-j35 (carnet) : comptes avec chien, outil encore inutilisé, mêmes garde-fous que chien-j1/j4 ; aperçus dans le tableau de bord.
4. tsc, lint, build, `--dry` ; branche poussée sans fusion ni mise en ligne.
