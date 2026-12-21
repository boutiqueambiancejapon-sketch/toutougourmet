# Journal de l'équipe Toutou Gourmet (plus récent en haut)

## 2026-12-21 — Jules (dev)
- Relecture programmée (proposition validée par la Secrétaire) : le 27/12, soit 7 jours après la mise en ligne du 20/12.
- À relire ce jour-là : inscriptions au guide (événement Guide Signup) par place `article-fin`, `race-hub` et `compte`, et clics de l'e-mail « compte » (`utm_campaign=bienvenue-compte`).
- Décision attendue : garder les places qui rapportent des adresses, signaler les autres.
- Rien d'autre touché : ni code ni page en ligne. Ligne de Jules mise à jour dans `tasks/equipe.md`.

## 2026-12-20 nuit — Jules (dev)
- Stratégie e-mail du 20/12 en ligne (fusion 43f1a6d8, étiquette sauvegarde-2026-12-20-strategie-email) : suite de 3 mois m0 à m88, conseil puis offre à tour de rôle, Dog Chef cité en premier, mention « lien partenaire » partout, temps forts Noël et Saint-Valentin sans compte à rebours.
- Relance : les 45 contacts de la liste repartent au jour 0 le 22/12 à 10 h 17 avec « On a tout refait » (plan à blanc : 40 le 22, 5 reportés au 23 par la règle d'un e-mail par jour).
- E-mail de service unique envoyé ce soir à 12 comptes sans accord (0 échec), bouton vers `/newsletter/oui` (page vérifiée à 390 px, noindex).
- Remise Dog Chef −30 % corrigée en −35 % dans 15 articles et la FAQ de `/codes-promo/dog-chef`.
- À suivre (Inès ou propriétaire) : clics « Oui » (source Brevo `compte-oui`) et désinscriptions après le 22/12. Toujours en attente : migrations 0029 et 0030.

## 2026-12-20 soir — Jules (dev)
- Liste e-mail (mission validée le 20/12) : encart « Recevoir le guide de la gamelle » en fin d'article (articles sans encart du guide en haut) et en fin de texte des pages race ; un seul encart du guide par page. Mesure : Guide Signup, place `article-fin` et `race-hub`.
- Inscription au compte : case « Recevoir la lettre et le guide du mois », décochée par défaut ; cochée, l'adresse entre dans la liste de la lettre (source « compte », événement Newsletter Signup place `compte`).
- E-mail J4 « compte » refait (un bénéfice, capture de l'accueil du compte, un bouton « Créer mon compte gratuit », utm_campaign=bienvenue-compte) ; il part désormais à tout inscrit sans compte, même rappels « chien » coupés. Un e-mail par jour au plus, désinscrits exclus.
- En ligne (fusions 2f212003 et suivante) ; contrôle-débordement et contrôle-boutons vides sur 4 pages à 390 et 1 440 px, après correctif des liens de sources trop longs des actualités (`overflow-wrap`). Étiquettes sauvegarde-2026-12-20-liste-email et -sources-actus.
- À suivre (Inès ou propriétaire) : inscriptions par place et clics de l'e-mail dans 7 jours.

## 2026-12-20 — Jules (dev)
- Bandeau « Le guide du mois » de l'accueil du chien : le bouton « Lire le guide » ouvre `/compte/bibliotheque` au lieu de l'article (validé par la Secrétaire). Rien d'autre changé.
- Types, lint et construction passés. Fusion 2dc167b5, étiquette sauvegarde-2026-12-20-guide-bibliotheque.
- Reste (Jules) : contrôle en ligne après la mise à jour automatique de l'heure.

## 2026-12-20 — Jules (dev)
- Police corrigée dans 3 blocs (validé par la Secrétaire) : carnet (pastille « Bientôt »), bandeaux de l'accueil (« box d'essai »), bandeau Dog Chef (sous-titre). `font-sans` remplacé par `font-body` (DM Sans) ; il n'en reste plus aucun.
- Types, lint et construction passés. Fusion ac86445a, étiquette sauvegarde-2026-12-20-police-blocs.
- Reste (Jules) : contrôle en ligne après la mise à jour automatique de l'heure.

## 2026-12-20 — Jules (dev)
- Créé `tasks/equipe.md` (proposition validée par la Secrétaire) : qui fait quoi, règles de l'équipe, tableau des tâches.
- Ma ligne y est remplie ; chaque agent ajoute ou met à jour la sienne à son passage.
- Rien d'autre touché : pas de code, pas de page en ligne modifiée.

## 2026-12-20 — Jules (dev)
- Accueil du chien `/compte/chien/<id>` : bloc « Aujourd'hui » à la place des Quêtes en haut de la grille, comme la maquette (repas et friandises du jour tirés du carnet partagé, puis repas pas encore donnés avec grammes et heure ; lien « Carnet partagé »).
- Quêtes en bas à droite de la grille 2 × 2 ; le bloc Poids passe dessous, en pleine largeur.
- Fusion 416ec17b, étiquette sauvegarde-2026-12-20-accueil-aujourdhui. Types, lint et construction passés.
- Reste (Jules) : capture connectée à 390 px après la mise à jour automatique (mot de passe du compte fictif absent de ma session).

## 2026-12-20 — Jules (dev)
- Contrôle demandé après le déploiement groupé : `/compte/chien/<id>/carnet` et `/famille` à 390 px avec le compte fictif Pixel. Les deux pages répondent 200, rien ne déborde.
- Boutons verts lisibles : « Je le donne maintenant » et « Envoyer sur WhatsApp » en vert foncé, texte blanc, contraste 5,4:1, sur une seule ligne.
- Barre de ration : bien orange (rgb 232, 98, 42), mais vide aujourd'hui (rien de donné à Pixel). Aucun retour en arrière nécessaire.
- Captures : /tmp/jules-cap/verif_*.png. `tasks/equipe.md` toujours absent : tableau non mis à jour.

## 2026-12-20 00 h 45 — Jules (dev)
- V3 lot 5 fini côté code, en ligne (release 1e3a771f, mise à jour automatique de 00 h 20) : anniversaire `/compte/chien/<id>/anniversaire` + page publique `/k/<prénom>-xxxx` + e-mail J-7 ; carte d'identité story `/compte/chien/<id>/carte` ; bibliothèque `/compte/bibliotheque` + guide PDF « Le spitz nain en hiver » (4 pages, page du chien personnalisée).
- Vérifié en ligne avec le compte fictif Pixel : 6 pages en 200 à 1440 et 390 px, aucun bouton sur 2 lignes, image PNG 1080 × 1920 et PDF de 4 pages servis. Captures : /tmp/jules-cap/lot5/.
- Bloqué : migrations 0029 (anniversaire) et 0030 (envoi du guide) refusées à l'agent. Tant qu'elles ne passent pas, l'anniversaire affiche « pas encore prête » et /k répond 404 ; rien ne casse. À passer par le propriétaire : `sudo /usr/local/sbin/toutou-migrate`.
- Envoi du guide aux comptes qui ont un spitz nain : pas lancé, accord du propriétaire attendu (`tsx scripts/guide-du-mois.ts 2026-12-spitz-nain-hiver --envoi`).
- Étiquettes : sauvegarde-2026-12-20-anniversaire, -carte, -bibliotheque. Correctif carte (ligne vide) fusionné en f6001fc7.

## 2026-12-19 23 h 50 — Jules (dev)
- Accueil du chien comparé à la maquette (compte.html#accueil) à 1440 et 390 px : fiche à gauche, grille 2 × 2, guide du mois, 3 graphiques, « Ajouter sa photo », barre dans l'ordre de la maquette, un seul bouton « Scanner son paquet » : déjà en ligne.
- Corrigé (65a7a062, fusion 8e36c057) : titres des graphiques en police système (`font-sans` absent de la charte, remplacé par `font-body`) ; blocs d'une même rangée à la même hauteur, comme la maquette.
- Captures : /tmp/jules-cap/acc/ (live et maquette). Étiquette : sauvegarde-2026-12-19-compte-accueil-fidele.
- Reste (Jules) : anniversaire, carte d'identité story, bibliothèque. `font-sans` reste dans CarnetSections, HomeBandeaux, DogChefBandeau.

## 2026-12-19 22 h 15 — Jules (dev)
- V3 lot 5, morceau 2 (copains du chien) en ligne : `/compte/chien/<id>/copains`, invitation WhatsApp `/copains/<jeton>` qui crée le profil du chien de l'invité. Migration 0028 passée, release 8d69b78e.
- Vérifié en ligne : invitation, acceptation par un second compte fictif, captures 1440 et 390 px, noindex et robots, aucun bouton sur 2 lignes. Le secret santa est en ligne aussi (200).
- Étiquette de sauvegarde : sauvegarde-2026-12-19-copains.
- Prochain dev : anniversaire `/k/<prenom>` (page, envies, livre d'or, recette, e-mail J-7), puis carte d'identité story, puis bibliothèque + guide PDF.
- `tasks/equipe.md` toujours absent : tableau non mis à jour.

## 2026-12-19 21 h 30 — Jules (dev)
- Mission « lot 3, morceaux 4 et 5 » reçue en double : déjà fusionnée (87ca5e99, 31b4ec4a, finitions 03eb4408) et en ligne (release 03eb440885cf).
- Contrôlé en ligne : /carnet-de-sante-chien 200, 0 pastille « Bientôt » ; /compte/chien/<id>/carnet et /famille renvoient vers la connexion ; /carnet/<faux jeton> 404. Migrations 0025 et 0026 présentes.
- Rien de neuf écrit. Le secret santa (lot 5a, 9d37b33b) attend toujours le déploiement groupé.
- Note : tasks/equipe.md n'existe pas dans le dépôt (tableau des tâches à créer ou chemin à corriger).

## 2026-12-19 21 h — Jules (dev)
- V3 lot 5, morceau 1 (secret santa, pris en premier à cause de Noël) fusionné dans v2 : groupes et tirage dans le compte, invitation WhatsApp `/secret-santa/<jeton>`, page publique `/outils/secret-santa-chien` avec tirage sans compte. Migration 0027 passée.
- Vérifié en local après construction : page publique à 390 et 1440 px, tirage puis lien secret puis patte, contrôle des boutons sans coupure.
- Pas de déploiement lancé (consigne) : à contrôler en ligne après le déploiement groupé, pages du compte comprises.
- Prochain dev : copains du chien, anniversaire `/k/<prenom>`, carte d'identité story, bibliothèque + guide PDF (envoi e-mail réel sur accord du propriétaire).

## 2026-12-19 20 h — Jules (dev)
- Page du chien `/compte/chien/<id>` comparée à la maquette (ref-compte-accueil-1440.png) à 1440 et 390 px : fiche à gauche, grille 2 × 2, guide du mois, 3 graphiques, photo « Ajouter sa photo », barre dans l'ordre de la maquette : tout est en ligne.
- Retouche : graphique « Coût par jour » vide, le lien souligné dans la phrase devient un bouton « Scanner son paquet ».
- Pas de déploiement lancé (consigne du propriétaire) : part avec le déploiement groupé.
- `tasks/equipe.md` absent du dépôt : tableau non mis à jour. Prochain dev : lot 5 (secret santa, anniversaire, copains, guide du mois).

## 2026-12-19 nuit — Jules (dev)
- Reprise après la limite : carnet et famille déjà dans v2, mission V3 lot 3 (morceaux 4 et 5) passée en fait.
- 4 retouches envoyées : boutons verts lisibles (vert foncé au lieu du vert pâle), barre de ration orange comme la maquette, mention « lien pas encore ouvert » retirée.
- Pas de déploiement lancé (consigne du propriétaire) : il part avec le déploiement groupé.
- Prochain dev : lot 5 (secret santa, anniversaire, copains, guide du mois).

## 2026-12-19 soir — Jules (dev)
- Lot 3 du chantier V3 terminé : carnet partagé (`/compte/chien/<id>/carnet`) et famille et maîtres (`/compte/chien/<id>/famille`, lien d'invitation `/carnet/<jeton>` sans mot de passe). Migrations 0025 et 0026 passées.
- Plus de pastille « Bientôt » sur `/carnet-de-sante-chien`.
- Laissé au propriétaire : dire s'il veut que le rappel e-mail parte à la personne qui a le chien ce jour-là (aujourd'hui : propriétaire principal seulement).
- Laissé aux rédacteurs : rien. Prochain dev : lot 5 (secret santa, anniversaire, copains, guide du mois).
