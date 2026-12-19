# Arborescence des articles par race

Liste de travail pour les agents de contenu (19/12/2026). Chaque race garde sa page mère `/chien/race/nourriture-{race}` ; les articles ci-dessous s'y rattachent et remontent tout seuls dans la section « Tous nos articles sur le {race} » dès que leur titre, leurs tags ou leur adresse nomment la race (`lib/race-articles.ts`).

Choix des races : les 10 fiches race les plus vues sur 30 jours (`analytics.events`, pages vues au 19/12/2026), faute d'accès direct à la Search Console. Une question par article, formulée comme une recherche Google ; à vérifier dans DataForSEO avant rédaction, au rythme des agents (pas de production en masse).

Règles : catégorie MDX existante (`CATEGORY_TABLE`), lien vers la page mère de la race en haut de l'article, renvoi au vétérinaire pour tout sujet de santé, pas de dose de médicament, skill `boileau` avant le premier jet. Les sujets d'éducation et de vie quotidienne sortent de la nutrition : un article court, et un lien vers la ration ou le profil du chien quand il a sa place.

Catégories : l'éducation et la vie quotidienne n'en ont pas encore. Les créer avant le premier article de ce type (`CATEGORY_TABLE`, emplacement d'image, une couverture), voir CLAUDE.md. `lib/race-articles.ts` range déjà les catégories `comportement` et `education` sous « Éducation et comportement », et toute catégorie inconnue sous « Vie quotidienne ».

## Spitz nain

Page mère : `/chien/race/nourriture-spitz-nain` (94 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes par jour pour un spitz nain ?
  - Mon spitz nain ne mange plus : que faire ?
- Santé
  - Quel est le poids idéal d'un spitz nain ?
  - Pourquoi mon spitz nain tousse comme une oie ?
- Éducation et comportement
  - Comment empêcher un spitz nain d'aboyer ?
  - Comment éduquer un spitz nain chiot ?
- Vie quotidienne
  - Comment brosser un spitz nain pendant la mue ?
  - Combien coûte un spitz nain par mois ?

## Westie

Page mère : `/chien/race/nourriture-westie` (46 pages vues sur 30 jours).

- Alimentation
  - Quelles croquettes pour un westie qui se gratte ?
  - Combien de grammes de croquettes pour un westie ?
- Santé
  - Pourquoi mon westie a la peau rouge ?
  - Quelle est l'espérance de vie d'un westie ?
- Éducation et comportement
  - Comment éduquer un westie têtu ?
  - Pourquoi mon westie creuse partout ?
- Vie quotidienne
  - Comment garder un westie bien blanc ?
  - Westie en appartement : est-ce possible ?

## Chihuahua

Page mère : `/chien/race/nourriture-chihuahua` (30 pages vues sur 30 jours).

- Alimentation
  - Combien de repas par jour pour un chihuahua ?
  - Mon chihuahua refuse ses croquettes : que faire ?
- Santé
  - Quel est le poids idéal d'un chihuahua ?
  - Hypoglycémie du chiot chihuahua : quels signes surveiller ?
- Éducation et comportement
  - Pourquoi mon chihuahua tremble ?
  - Comment apprendre la propreté à un chihuahua ?
- Vie quotidienne
  - Faut-il un manteau à un chihuahua en hiver ?
  - Combien de temps promener un chihuahua ?

## Patou (Montagne des Pyrénées)

Page mère : `/chien/race/nourriture-patou-montagne-pyrenees` (24 pages vues sur 30 jours).

- Alimentation
  - Combien mange un patou par jour ?
  - Quelles croquettes pour un chiot patou ?
- Santé
  - Quel est le poids d'un patou adulte ?
  - Comment éviter la torsion d'estomac chez le patou ?
- Éducation et comportement
  - Comment éduquer un patou ?
  - Pourquoi mon patou aboie la nuit ?
- Vie quotidienne
  - Un patou peut-il vivre en maison sans troupeau ?
  - Combien coûte l'entretien d'un patou par an ?

## Cavalier King Charles

Page mère : `/chien/race/nourriture-cavalier-king-charles` (23 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes pour un cavalier king charles ?
  - Quelles friandises pour un cavalier king charles qui grossit ?
- Santé
  - Quel est le poids idéal d'un cavalier king charles ?
  - Souffle au cœur du cavalier king charles : que faut-il savoir ?
- Éducation et comportement
  - Comment éduquer un cavalier king charles ?
  - Un cavalier king charles peut-il rester seul ?
- Vie quotidienne
  - Comment entretenir les oreilles d'un cavalier king charles ?
  - Cavalier king charles et enfants : bonne idée ?

## Welsh Corgi Pembroke

Page mère : `/chien/race/nourriture-welsh-corgi-pembroke` (18 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes pour un corgi ?
  - Comment faire maigrir un corgi ?
- Santé
  - Quel est le poids idéal d'un corgi ?
  - Le corgi a-t-il souvent mal au dos ?
- Éducation et comportement
  - Comment éduquer un corgi ?
  - Pourquoi mon corgi mordille les talons ?
- Vie quotidienne
  - Le corgi perd-il beaucoup de poils ?
  - Corgi en appartement : est-ce possible ?

## Cane Corso

Page mère : `/chien/race/nourriture-cane-corso` (17 pages vues sur 30 jours).

- Alimentation
  - Combien mange un cane corso par jour ?
  - Quelles croquettes pour un chiot cane corso ?
- Santé
  - Quel est le poids d'un cane corso adulte ?
  - Dysplasie de la hanche chez le cane corso : comment la limiter ?
- Éducation et comportement
  - Comment éduquer un cane corso ?
  - Le cane corso est-il dangereux ?
- Vie quotidienne
  - Faut-il un permis pour un cane corso ?
  - Combien coûte un cane corso par mois ?

## Bichon havanais

Page mère : `/chien/race/nourriture-bichon-havanais` (17 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes pour un bichon havanais ?
  - Quelles friandises pour un bichon havanais ?
- Santé
  - Quel est le poids idéal d'un bichon havanais ?
  - Pourquoi mon bichon havanais a les yeux qui coulent ?
- Éducation et comportement
  - Comment éduquer un bichon havanais ?
  - Un bichon havanais peut-il rester seul la journée ?
- Vie quotidienne
  - Comment toiletter un bichon havanais ?
  - Le bichon havanais perd-il ses poils ?

## Berger australien

Page mère : `/chien/race/nourriture-berger-australien` (14 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes pour un berger australien ?
  - Quelles croquettes pour un chiot berger australien ?
- Santé
  - Quel est le poids idéal d'un berger australien ?
  - Gène MDR1 du berger australien : quels médicaments éviter ?
- Éducation et comportement
  - Comment éduquer un berger australien ?
  - Comment occuper un berger australien qui s'ennuie ?
- Vie quotidienne
  - Combien de temps promener un berger australien ?
  - Berger australien en appartement : est-ce possible ?

## Schnauzer nain

Page mère : `/chien/race/nourriture-schnauzer-nain` (13 pages vues sur 30 jours).

- Alimentation
  - Combien de croquettes pour un schnauzer nain ?
  - Quelle alimentation pauvre en graisses pour un schnauzer nain ?
- Santé
  - Quel est le poids idéal d'un schnauzer nain ?
  - Pancréatite du schnauzer nain : quels signes surveiller ?
- Éducation et comportement
  - Comment éduquer un schnauzer nain ?
  - Comment empêcher un schnauzer nain d'aboyer ?
- Vie quotidienne
  - Comment toiletter un schnauzer nain ?
  - Le schnauzer nain perd-il ses poils ?
