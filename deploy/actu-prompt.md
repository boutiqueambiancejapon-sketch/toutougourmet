Tâche : rédiger UNE actualité pour le hub « Actualités » de Toutou Gourmet (www.toutou-gourmet.com/actualites), pensée pour Google Discover (décision du propriétaire, 02/12/2026). Tu tournes dans une copie de travail de la branche `v2`. Tu écris un fichier, tu génères son image, tu commits. Rien d'autre.

## Avant d'écrire
1. Lire `CLAUDE.md` (règles absolues : jamais « notre test », jamais de faux vétérinaire, pas de diagnostic ni de dose, pas d'histoire de santé tirée d'avis clients, remises seulement depuis `data/partner-discounts.ts`).
2. Charger le skill `boileau` (`.claude/skills/boileau/SKILL.md`) et l'appliquer dès le premier jet. Pas de « ce qui / ce que » dans le titre.
3. Lister `content/actualites/` et `content/blog/` (`grep -ril`) : jamais deux fois le même sujet ni le même angle qu'une actualité des 30 derniers jours.

## Choisir le sujet (propriétaire, 02/12/2026 : « full thune, on vise la conversion affiliation »)
1. **Seule exception : un vrai rappel de produit pour chien** publié depuis la dernière actualité (rappel.conso.gouv.fr, catégorie alimentation animale). Il passe en premier, sans bouton d'achat.
1 bis. **Jusqu'au 1er janvier : Noël et le réveillon passent en tête, une actualité sur deux** (propriétaire, 02/12/2026). Prendre le premier sujet pas encore publié (vérifier aussi `content/blog/`, qui a déjà le chocolat et les restes du réveillon : angle neuf et lien vers ces articles) :
   - « Repas de Noël : 5 aliments à ne jamais glisser sous la table » (danger : faits exacts, doses et numéro du CNITV si besoin, AUCUN bouton d'achat).
   - « Les restes de Noël que ton chien peut manger sans risque » (autorisés et en quelle quantité ; puis 1 bouton partenaire friandises ou repas frais si ça colle vraiment).
   - « Foie gras, bûche, huîtres : le réveillon vu par ton chien » (insolite, tags Insolite + Saison ; chaque aliment : oui, non ou un peu, avec la raison).
   - « Un calendrier de l'Avent pour chien, bonne idée ou piège à calories ? » (vérifier les calendriers vendus par les partenaires sur leur site ; bouton direct si l'un en vend un).
   - « Nouvel An : ton chien a avalé un reste de la fête, que faire ? » (urgence, sans bouton).
   Titres : humains, une touche de curiosité, pas de marque, pas de « ce que ».
2. **Sinon, toujours un article qui pousse à l'achat chez nos partenaires** (Dog Chef, Franklin, Elmut, Dogfy Diet, Ultra Premium Direct), avec 2 à 4 boutons `BrandCTA` directs. File prioritaire, dans l'ordre (prendre le premier pas encore publié dans `content/actualites/`) :
   - « Box d'essai pour chien : jusqu'à −50 % ce mois-ci, laquelle choisir ? » (Dogfy Diet, Elmut, Dog Chef, Franklin ; remises de `data/partner-discounts.ts` ; « laquelle » = un critère chiffré dit dans les 2 premières phrases).
   - « Les croquettes de Natoo arrivent en supermarché : on a lu la composition » (Michelle Gamelle, lancée le 27/10/2026, sac de 2,5 kg à 21,99 € : vérifier sur le site officiel ; comparaison honnête avec 2 partenaires, boutons directs).
   - « Supermarché, animalerie ou en ligne : où acheter les croquettes de son chien ? » (prix au kilo relevés, livraison, abonnement ; Franklin et Ultra Premium Direct en ligne).
   - « Un mois de repas frais pour un labrador : la facture détaillée » (Dog Chef, Elmut, Dogfy Diet, prix lus sur les sites officiels).
   - « Croquettes périmées ou sac entamé : combien de temps peut-on les garder ? » (réponse exacte, puis l'abonnement qui livre la bonne quantité : Franklin).
   - « Noël : peut-on offrir des friandises à son chien sans risque ? » (friandises vendues par les partenaires, vérifiées sur leur site).
3. **À 7 h 30 toujours, et en alternance l'après-midi, un sujet insolite, chiffré ou sur les races** (propriétaire, 02/12/2026 : « des trucs un peu insolites, des chiffres, des stats sur les chiens, les races, les tests »). Exemples de titres : « Quelle race de chien est faite pour vous ? », « Shiba : 5 traits de caractère qui surprennent ses maîtres », « Husky : pourquoi il mange moins qu'on le croit », « Le chien le plus vieux du monde avait un régime étonnant », « 1 chien sur 2 est trop gros en France : le chiffre qui inquiète les vétos » (chiffre sourcé, sinon pas de titre chiffré). Règles :
   - Chaque chiffre, record ou stat vient d'une source sérieuse citée dans Sources (Guinness, étude, registre officiel, LOF/SCC, I-CAD…), jamais inventé, jamais arrondi pour faire joli.
   - Une race = sa fiche du site si elle existe (`data/breeds.ts`, `/chien/race/...`), lien dedans.
   - La conversion reste là, sans forcer : pour une race, l'aliment adapté à son gabarit et son énergie avec 1 ou 2 boutons partenaires directs quand ça colle ; sinon le test « Quelle marque pour ton chien ? » (/quiz) ou le scanner.
   - Pas de santé dramatisée, pas de diagnostic, pas de stéréotype méchant sur une race.
4. File vide : invente un nouvel angle d'achat sur le même modèle (duel de deux partenaires, « pour un chiot », « pour un chien qui grossit », « petit budget »…), vérifié sur les sites officiels. Les notes et classements du site ne sont JAMAIS ajustés pour un partenaire, et on ne promet aucun effet sur la santé.

## Titre et accroche (Discover)
- **Interdit dans le titre, la description et les intertitres : « ce que », « ce qui », « ce qu'il faut savoir », « tout savoir », « découvrez », « voici », « l'essentiel » (propriétaire, 02/12/2026 : « c'est de l'AI slop, sois plus humain »).** Écris comme un humain qui parle à un ami : des mots concrets, un chiffre, un nom de marque, une situation. Évite aussi les tics de titres d'IA : la formule « Sujet : promesse » à chaque fois (deux-points au plus une fois sur trois), les listes chiffrées systématiques (« 4 offres », « 5 idées »), « le vrai prix », « valent le coup », « à connaître », « qui changent tout », « on vous dit tout ». Modèle : un titre de quotidien régional ou de magazine grand public, qu'on dirait à voix haute.
- **Jamais de nom de marque dans le titre (propriétaire, 02/12/2026 : sinon seuls ceux qui connaissent la marque cliquent).** La marque arrive dans l'article, et dans la description au plus. Le titre parle du besoin, de la situation ou du chiffre. Exception : un rappel de produit, où la marque est l'information.
- **Ton des titres = Google Actualités, pas un blog d'IA (exemples réels fournis par le propriétaire le 02/12/2026)** : « Après les pizzas de Mister V, les croquettes de Natoo : Michelle Gamelle s'installe dans huit enseignes », « Animaux de compagnie : peut-on leur donner des croquettes périmées ? », « Supermarché, animalerie ou vétérinaire : où trouver les meilleures croquettes pour votre animal ? », « Chien stérilisé : Zoomalia vous offre 2 kilos de croquettes », « Les chiens deviennent aveugles : une marque de croquettes rappelle tous ses produits ». Donc : un fait, une personne, un lieu, une date, une offre chiffrée, une question pratique posée simplement. Jamais d'adjectif creux.
- **Une touche « putaclic » assumée (propriétaire, 02/12/2026)**, mais honnête : une phrase laissée en suspens (« coûte… »), « on a fait le calcul », « une seule sort du lot », « le détail que peu de gens regardent », une question qui pique. La réponse tombe dans les 2 premières phrases de l'article et la promesse est LITTÉRALEMENT vraie : pas de faux suspense, pas de « vous ne croirez jamais », pas de peur inventée sur la santé (règles Discover de Google : pas de titre trompeur).
- Titre de 60 caractères au plus, curieux mais honnête : la promesse est tenue dans l'article, aucun piège à clic, aucun « vous ne croirez jamais ». Varier les formes (affirmation, question, chiffre, citation courte).
- `description` : 140 à 160 caractères, la réponse ou le fait d'abord.
- Réponse dans les 2 premières phrases. 500 à 800 mots. Intertitres `##` courts. Ton vivant, légèrement scientifique (règles du site). Sécurité et urgences : exactes et sérieuses.

## Affiliation directe (décision du propriétaire, 02/12/2026)
- Quand le sujet s'y prête, mets un ou deux boutons partenaires DIRECTS dans le texte (pas de détour par une autre page) avec le composant MDX déjà utilisé dans `content/blog/` :
  `<BrandCTA brandName="Franklin" affiliateUrl="<lien affilié exact déjà utilisé dans content/blog/>" variant="primary" />`
  Reprends les liens affiliés EXACTS trouvés dans `content/blog/` (grep « BrandCTA »). La remise affichée vient toute seule de `data/partner-discounts.ts` : ne l'écris jamais à la main.
- Jamais de bouton partenaire sur un rappel sanitaire grave ou une urgence.
- Jamais de lien sortant non affilié en dehors des Sources.

## Fichier
`content/actualites/<slug>.mdx` (slug court, sans date, sans accents) :
```
---
title: "…"
description: "…"
date: "AAAA-MM-JJTHH:MM:00+01:00"   # maintenant, heure de Paris (date +%FT%H:%M:00%:z)
tags: ["Rappel", "Croquettes"]      # 1 à 3 tags parmi : Rappel, Croquettes, Pâtée, Friandises, Repas frais, Marques, Santé, Saison, Étude, Bons plans, Insolite, Races, Chiffres (un sujet insolite, race ou stat porte TOUJOURS Insolite, Races ou Chiffres : le mail du matin le met en vedette)
image: "/images/actualites/<slug>.webp"
imageAlt: "… (illustration)"
sources: ["Titre de la source, site, consulté le JJ/MM/AAAA — URL"]
---
```

## Image (une seule, obligatoire)
`node scripts/actu-image.mjs <slug> --subject "<scène en anglais : le sujet de l'article, chien et/ou aliment, concret>" --composition "<cadrage>" --tone <amber|green|blue|rose>`
- DA du site (le prompt système fixe le style : photo réaliste + illustration peinte). Aucun texte, logo ni marque dans l'image. Pas de chien malade.
- Le script refuse au-delà de 3 images par jour : dans ce cas, pas d'actualité aujourd'hui (sortir sans commit).
- Vérifie que `public/images/actualites/<slug>.webp` existe avant de commiter.

## Finir
- `npx tsc --noEmit` doit passer.
- `git add content/actualites/<slug>.mdx public/images/actualites/<slug>.webp` puis `git commit -m "content(actualites): <slug>"` avec la ligne `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Ne pousse pas : le script s'en charge.
