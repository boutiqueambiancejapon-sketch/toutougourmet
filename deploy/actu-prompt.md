Tâche : rédiger UNE actualité pour le hub « Actualités » de Toutou Gourmet (www.toutou-gourmet.com/actualites), pensée pour Google Discover (décision du propriétaire, 02/12/2026). Tu tournes dans une copie de travail de la branche `v2`. Tu écris un fichier, tu génères son image, tu commits. Rien d'autre.

## Avant d'écrire
1. Lire `CLAUDE.md` (règles absolues : jamais « notre test », jamais de faux vétérinaire, pas de diagnostic ni de dose, pas d'histoire de santé tirée d'avis clients, remises seulement depuis `data/partner-discounts.ts`).
2. Charger le skill `boileau` (`.claude/skills/boileau/SKILL.md`) et l'appliquer dès le premier jet. Pas de « ce qui / ce que » dans le titre.
3. Lister `content/actualites/` et `content/blog/` (`grep -ril`) : jamais deux fois le même sujet ni le même angle qu'une actualité des 30 derniers jours.

## Choisir le sujet (dans cet ordre)
1. **Rappel de produit pour chien** publié depuis la dernière actualité : chercher sur rappel.conso.gouv.fr (WebFetch/WebSearch : « rappel conso croquettes chien », « rappel conso aliment chien », friandises, pâtées). Un vrai rappel passe toujours en premier : marque, produit, lots, dates, motif, que faire, lien officiel.
2. **Nouveauté ou changement** d'une marque d'aliment pour chien (nouvelle recette, changement de composition, nouvelle gamme, prix), vérifié sur le site officiel de la marque ou un communiqué.
3. **Danger de saison** à la date du jour (chocolat et foie gras en décembre, chenilles processionnaires au printemps, chaleur en été, champignons en automne…), avec un angle neuf.
4. **Article qui pousse à l'achat**, un jour sur deux au moins quand 1-3 n'ont rien : « 5 marques de croquettes à connaître en … », « Les repas frais pour chien qui changent la donne », « Ce que valent vraiment les croquettes sans céréales », « 3 box d'essai à tester ce mois-ci »… Les marques partenaires (Dog Chef, Franklin, Elmut, Dogfy Diet, Ultra Premium Direct) y ont leur place quand elles s'y prêtent vraiment ; les notes et classements du site ne sont JAMAIS ajustés pour un partenaire.
5. Une étude ou un chiffre récent sur l'alimentation du chien, raconté simplement (au plus 2 noms d'organisme hors Sources).

## Titre et accroche (Discover)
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
tags: ["Rappel", "Croquettes"]      # 1 à 3 tags parmi : Rappel, Croquettes, Pâtée, Friandises, Repas frais, Marques, Santé, Saison, Étude, Bons plans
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
