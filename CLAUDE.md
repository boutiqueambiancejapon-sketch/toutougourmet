# Toutou Gourmet

Lis PROGRESS.md (sections récentes en bas) avant chaque session, puis le fichier de `docs/` qui correspond à la tâche ; pour une tâche transversale, `docs/CDC.md`.

Pour rédiger un contenu (article, page pilier ou cluster), lis `docs/09-seo-geo-guide.md` en entier. Pour tout texte en français destiné au site (article, page, FAQ, méta, bouton, tâche de génération), charge le skill `boileau` avant le premier jet : ses règles évitent un aller-retour de correction. Pour une mise en ligne, charge le skill `deployer`.

## Où on va

Toutou Gourmet passe d'un site de contenu et d'affiliation à la plateforme qui aide les propriétaires à bien nourrir leur chien : comprendre ce qu'il mange, choisir un aliment adapté, suivre son alimentation au même endroit. On reste centré sur la nutrition canine.

Objectif : 5 000 €/mois de revenus, puis 10 000 €/mois. Parcours visé : Google → article, outil, scanner ou Milo → compte gratuit → profil du chien → usage régulier → revenus (affiliation, puis Premium). Aujourd'hui le visiteur clique sur un partenaire et ne revient pas : c'est le problème à résoudre.

Les piliers : contenu SEO et GEO (articles automatiques à 7 h et 0 h 15, pages piliers, pages « Avis + marque », classements `/meilleures-…`, fiches indexées par lots via `app.fiche_index`) ; base produits et quatre barèmes déterministes ; scanner (l'IA lit l'étiquette, notre algorithme note, il reste simple) ; Milo, l'assistant (une réponse sans compte, puis compte obligatoire, 5 questions par jour, renvoi au vétérinaire sur les sujets sensibles) ; compte « Mon chien » ; revenus (affiliation Maxi Zoo, Dog Chef, Franklin, Elmut, Dogfy Diet, Ultra Premium Direct ; Premium à 3,99 €/mois prévu, lot 7 de `tasks/todo.md`, CGV à écrire avant de vendre) ; anglais sous `/en` plus tard.

## Ce qu'on ne fait pas, et pourquoi

- Ajuster une note ou un classement pour un partenaire : la confiance des lecteurs est l'actif du site.
- Écrire « notre test », « testé par nous », inventer un vétérinaire relecteur ou promettre un soin : c'est faux et trompeur.
- Donner un diagnostic ou une dose de médicament : on renvoie vers le vétérinaire, pour la sécurité du chien.
- Raconter des histoires de santé tirées d'avis clients sur les pages partenaires : allégations non vérifiables.
- Refaire le menu ou le design global sans préversion validée par le propriétaire.
- Multiplier les appels payants (IA, images) sans son accord : une image par emplacement, le reste se demande.

## Le propriétaire

Mathias, non technique, francophone, suit souvent depuis son iPhone et veut des réponses courtes. Il veut avancer vite, en prod directement, avec une maquette seulement pour un changement de design global. Demander avant toute action destructive ou toute dépense. Ne jamais lui demander de coller un secret.

## Ce que le code ne dit pas

- Sites : www.toutou-gourmet.com et dashboard.toutou-gourmet.com. Dans le tableau de bord, les liens vers le site public sont absolus.
- Hébergement : VPS one.com (Caddy, systemd, PostgreSQL ; `deploy/README.md`), plus de Vercel depuis le 2026-11-02. Pas de service propre à Vercel (KV, Blob, Edge Config, Cron) : le site doit rester portable.
- DNS chez Cloudflare (enregistrements en « DNS only »), nom de domaine chez Vercel.
- Branche de prod : `v2`. Toute modification part d'une branche tirée de `v2` et y revient en `--no-ff` une fois le build passé ; pas de force-push sur `v2`, qui est la prod.
- Next.js reste en 16.4.6 : une montée de version passe par une PR dédiée.
- Base : schéma `app` géré par Drizzle, schéma `analytics` en SQL écrit à la main dans `db/analytics.sql`.
- Plan : `tasks/todo.md` ; décisions : `DECISIONS.md` ; leçons : `tasks/lessons.md`. Éditeur : Toutou Gourmet (Mathias Cetani), Merchtem, Belgique, BCE BE 0683.927.006, bonjour@toutou-gourmet.com.
- Le dépôt est public : aucun secret dans le code ni dans un commit. Les secrets vivent dans `/srv/toutou/shared/.env`.

## Comment travailler

- Tâche de plus de 3 étapes : un plan dans `tasks/todo.md` d'abord. En cas de blocage, s'arrêter et refaire le plan plutôt que forcer.
- Après une correction du propriétaire, ajouter la leçon dans `tasks/lessons.md`.
- Avant de dire « fait », le prouver : page servie, capture à 390 px, script lancé.
- Bug signalé : le corriger sans questions, avec les journaux et les tests.
- Au plus 2 chantiers lourds en même temps, jamais deux sur les mêmes fichiers.
- Un seul doute bloquant à la fois.

## Choix du code qui ne se voient pas d'un coup d'œil

- `next/image` partout, avec width et height ; `priority` seulement sur l'image principale du haut de page, une par page.
- Couleurs et tailles en variables CSS : la charte change sans toucher aux composants.
- Pas de `'use client'` dans un `page.tsx` : on isole l'interactif dans un sous-composant pour que le texte indexable (H1, H2, paragraphes, listes) soit rendu côté serveur. Vérification : `curl` sur la page renvoie le H1 et le premier paragraphe sans JavaScript.
- Chaque `fetch` dit explicitement son cache (`next: { revalidate }` ou `cache: 'no-store'`).
- Polices par `next/font` seulement, 2 familles au plus (Fraunces et DM Sans, 3 graisses ; exception notée dans DECISIONS.md). `adjustFontFallback` manque encore sur les deux : l'ajouter si on touche `layout.tsx`.
- Bibliothèque d'animation (Motion, GSAP, Lottie…) permise si les Core Web Vitals restent bons, mesurés avant et après sur mobile (LCP < 2,5 s, INP < 200 ms, CLS < 0,1) ; jamais pour afficher le titre, version sans animation pour `prefers-reduced-motion` (propriétaire, 19/12/2026).
- `unsafe-eval` dans la CSP vient de Plausible : exception notée dans DECISIONS.md.
- Les remises partenaires viennent seulement de `data/partner-discounts.ts`, pour qu'un code expiré se corrige à un seul endroit.
- Boutons sur une seule ligne (`whitespace-nowrap`) ; composants de 150 lignes au plus ; un TODO porte un numéro d'issue GitHub.
- Annotation d'une règle du cahier des charges dans le code : `// @cdc [section] — [règle courte]`.

## Images et couvertures

Chaque page a une couverture dérivée de sa catégorie. On ne met jamais un chemin d'image en dur : `<Illustration slot="..." />` lit `data/images-manifest.ts` et sert `/public/images/{group}/{id}.webp` si `imageReady` vaut true, sinon un visuel de remplacement. L'image Open Graph d'un article vient aussi de `frontmatter.category` (voir `generateMetadata` des pages d'article).

Un article MDX doit avoir un `frontmatter.category` présent dans `CATEGORY_TABLE` de `components/blog/blog-categories.ts` : sinon la couverture et l'image de partage retombent sans prévenir sur `cat-nutrition`. `frontmatter.categorySlug` donne l'adresse finale `/chien/{categorySlug}/{slug}`.

Nouvelle catégorie : l'ajouter à `CATEGORY_TABLE`, déclarer son emplacement dans le manifeste (`imageReady: false`), générer une seule image avec Gemini selon `docs/prompts/gemini-image-system.md` (ratio 3:2), la déposer dans `/public/images/articles/{slot}.webp`, la compresser sous 150 Ko avec `node scripts/compress-images.mjs`, passer `imageReady` à true, puis commit `feat(images): add cover for {category}`.

## Ton des articles

Réponse rapide, ton vivant, un peu scientifique sans faire étude, au plus 2 noms d'organismes hors du bloc « Sources » (skill `boileau`, règles 35 à 49). Sécurité et urgences toujours exactes. Un produit se décrit à partir de sa page officielle.

## Git et fin de session

Conventional Commits en anglais, terminés par la ligne `Co-Authored-By` demandée. En fin de session : mettre à jour PROGRESS.md (et DECISIONS.md si une décision est prise), `git add PROGRESS.md DECISIONS.md && git commit -m "docs: update PROGRESS and DECISIONS"`, pousser `v2`, et déployer si du code a changé.
