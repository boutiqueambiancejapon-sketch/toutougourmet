# Clusters de Toutou Gourmet

Tenu par Inès (SEO/GEO). Règle du propriétaire du 20/12/2026 : un seul cluster à la fois (pilier, filles, fiches, maillage serré),
jusqu'à en être la référence, puis le suivant après X jours. Les articles de 7 h et de 20 h appartiennent au cluster actif
(`deploy/new-article-prompt.md`, section « Choisir le sujet » ; liste dans `docs/plan-editorial-outils.md`, section « Cluster actif »).

## Données lues le 20/12/2026

Search Console, 28 jours au 19/12 : 468 pages, 84 088 affichages, 165 clics. Clics vers les partenaires (France et Belgique,
30 jours) : Maxi Zoo 74, Ultra Premium Direct 27, Dog Chef 22, Franklin 14. Ventes enregistrées depuis le 18/11 : Dog Chef 200 €,
Linkavista 88 €, Franklin 40 €, Elmut 40 €.

| Cluster | Pages | Affichages 28 j | Clics | Position | Clics partenaires |
|---|---|---|---|---|---|
| Croquettes selon le profil du chien | ~45 | ~6 500 | ~15 | 25 à 68 | ~45 (la moitié du site) |
| « Peut-il manger » (fruits, légumes, viandes, féculents) | 52 | 17 500 | 10 | 10 à 15 | ~0 |
| Urgences | 20 | 18 900 | 59 | 9,7 | ~0 |
| Avis et marques (avis, /chien/marque, codes promo) | 67 | 9 300 | 19 | 22 à 31 | ~15 |
| Pâtées et repas frais | ~15 | ~1 600 | 2 | 12 à 30 | ~30 |
| Races | 33 | 5 600 | 9 | 20,9 | ~5 |
| Santé (hors croquettes) | ~30 | ~2 500 | 7 | 35 | ~5 |

## Cluster actif : « Quelles croquettes pour mon chien ? » (du 20/12/2026 au 19/01/2027, X = 30 jours)

Pourquoi lui : c'est là que se fait le revenu (la moitié des clics partenaires : pâtées 22, stérilisé 15, senior 12, petit chien 5),
c'est la plus grosse demande commerciale (Semrush : 52 000 recherches par mois sur « croquettes + profil » ; chiot 3 500,
stérilisé 3 200, hypoallergéniques 2 300, sans céréales 3 000) et nos positions y sont faibles (25 à 68) : la marge est la plus grande.
« Peut-il manger » et urgences sont déjà en position 10 : ils attendront sans risque.

### Pilier
- `/meilleures-croquettes` (794 affichages, position 48,6 : le pilier est trop bas). Il doit répondre en tête, puis renvoyer vers
  chaque profil ci-dessous par un bloc « Selon votre chien », et vers `/choisir-croquettes` et le scanner.

### Filles existantes (une par profil)
| Profil | Page qui porte l'intention | Affichages | Position | Doublon à traiter |
|---|---|---|---|---|
| Chiot | /meilleures-croquettes/chiot | 0 | – | /croquettes-chien/chiot (54, pos. 52,6), croquettes-chiot-grande-race (108), croquettes-chiot-petite-race (68) |
| Stérilisé | /chien/alimentation-quotidienne/croquettes-chien-sterilise | 279 | 37,1 | – |
| Senior | /chien/avis-marques/meilleures-croquettes-chien-senior | 625 | 27,7 | /croquettes-chien/senior (4) |
| Petit chien | /chien/avis-marques/meilleures-croquettes-petit-chien | 492 | 25,3 | /croquettes-chien/petit-chien (15) |
| Grand chien | /meilleures-croquettes/grand-chien | – | – | /croquettes-chien/grand-chien (53, pos. 50,6) |
| Chien moyen, adulte | /meilleures-croquettes/chien-moyen, /adulte | – | – | – |
| Sans céréales | /chien/alimentation-quotidienne/croquettes-sans-cereales-chien | 8 | 36,8 | /croquettes-chien/sans-cereales (113, pos. 68,4), croquettes-chien-intolerant-cereales |
| Hypoallergéniques | /chien/alimentation-quotidienne/croquettes-chien-allergique | – | – | chien-allergique-poulet-dinde (41, pos. 6,3 : garder, intention « poulet ») |
| Surpoids, light | /chien/sante/croquettes-chien-surpoids | 28 | 68,1 | – |
| Digestion sensible | /chien/alimentation-quotidienne/croquettes-chien-digestion-sensible | 22 | 40,2 | – |
| Chien de chasse, sportif, travail | meilleures-croquettes-chien-de-chasse (906, pos. 9,7), croquettes-chien-sportif, croquettes-chien-travail | | | – |
| Pas cher | /croquettes-chien/pas-cher | 65 | 33,0 | – |

Les pages santé (reins, foie, diabète, cœur…) restent hors classement (règle « maladie grave : pas de classement ») : elles ne
sont pas des filles de ce cluster, on ne les touche pas pendant X.

### Doublons : une intention = une page (une fusion à la fois, règle Toutou « un petit changement à la fois »)
1. Sans céréales d'abord (3 adresses, la meilleure en position 36) : garder l'article `croquettes-sans-cereales-chien` (porteur du
   classement), faire de `/croquettes-chien/sans-cereales` la page « prix » (« dès X €/kg », sans viser « meilleures »), relier les deux.
   `croquettes-chien-intolerant-cereales` garde l'angle « intolérance » et renvoie vers l'article.
2. Chiot ensuite : Google montre `/croquettes-chien/chiot` et ignore `/meilleures-croquettes/chiot`. Choisir une seule page pour
   « croquettes chiot » (décision de l'architecte après lecture des requêtes), l'autre devient « prix » ou redirige.
3. Grand chien, senior, petit chien : même traitement, un par semaine, en regardant l'effet du précédent.

### Doublons traités (20/12/2026)
Règle : une intention « croquettes <profil> » = une seule page (colonne « porte l'intention » du tableau). Carte du cluster
dans `lib/cluster-croquettes.ts` (pilier, 8 profils, voisins, satellites) ; liens dans `components/cluster/ClusterCroquettes.tsx`.

| Profil | Page qui porte l'intention | Doublon | Traitement |
|---|---|---|---|
| Chiot | /meilleures-croquettes/chiot | /croquettes-chien/chiot | Facette boutique passée en intention « prix » : « Croquettes chiot pas cher : le prix du jour au kilo », H1 « Croquettes pour chiot au meilleur prix », lien vers le classement en tête. Pas de canonique : la page sert une autre requête (achat, prix). |
| Chiot | idem | croquettes-chiot-grande-race, croquettes-chiot-petite-race | Gardées (intention « grande race » / « petite race », titres déjà distincts) ; lien en tête vers la page chiot et le pilier. |
| Stérilisé | /chien/alimentation-quotidienne/croquettes-chien-sterilise | /croquettes-chien/sterilise | Facette en intention « prix » (« … pas cher : prix au kilo »), lien vers l'article. |
| Senior | /chien/avis-marques/meilleures-croquettes-chien-senior | /croquettes-chien/senior | Idem. |
| Petit chien | /chien/avis-marques/meilleures-croquettes-petit-chien | /croquettes-chien/petit-chien | Idem. |
| Grand chien | /meilleures-croquettes/grand-chien | /croquettes-chien/grand-chien | Idem (« le gros sac au meilleur prix »). |
| Sans céréales | /chien/alimentation-quotidienne/croquettes-sans-cereales-chien | /croquettes-chien/sans-cereales ; croquettes-chien-intolerant-cereales | Facette en intention « prix » ; l'article « intolérant » garde l'angle intolérance et renvoie vers la page sans céréales. |
| Hypoallergéniques | /chien/alimentation-quotidienne/croquettes-chien-allergique | /croquettes-chien/hypoallergeniques ; chien-allergique-poulet-dinde | Facette en intention « prix » ; l'article poulet-dinde (position 6,3) garde son intention et renvoie vers la page allergique. |
| Surpoids | /chien/sante/croquettes-chien-surpoids | aucun | Lien pilier et voisins seulement. |

Aucune redirection ni canonique croisée : chaque doublon garde une requête propre (prix, sous-profil), et les adresses restent.
Maillage : le pilier a le bloc « Selon ton chien » (8 liens) ; chaque page qui porte un profil affiche sous son titre
« Toutes les croquettes notées » + ses 2 voisins ; chaque facette affiche en tête « Pas encore décidé ? <question du profil> ».
Notes et ordres de classement inchangés. À relire le 19/01/2027 avec le reste du cluster.

### Pages manquantes
- « Quelle quantité de croquettes pour un chiot ? » (260 + 210 par mois ; aujourd'hui une section de alimentation-chiot-2-6-mois :
  vérifier d'abord si la section suffit, sinon page fille).
- « Croquettes sans céréales pour chiot » (260 par mois) : section dans la page sans céréales, pas une page.
- « Croquettes chien stérilisé ou light : quelle différence ? » (guide, relie stérilisé et surpoids).

### Maillage à serrer
- Pilier → chaque profil ; chaque profil → pilier dès le TL;DR, et → 2 profils voisins (chiot ↔ petit chien ↔ grand chien ;
  stérilisé ↔ surpoids ; sans céréales ↔ hypoallergéniques ↔ digestion sensible ; senior ↔ arthrose).
- Chaque avis de marque ou de modèle → le classement du profil visé (déjà dans la règle « Cluster scanner » du prompt).
- Pages race (`nourriture-{race}`) → le profil de taille de la race (petit, moyen, grand chien).

## Ordre des clusters suivants

| # | Cluster | Pilier | Pourquoi à ce rang | Dates prévues |
|---|---|---|---|---|
| 1 | Croquettes selon le profil (actif) | /meilleures-croquettes | revenu + marge de position | 20/12 → 19/01 |
| 2 | Pâtées et repas frais | /meilleures-patees | Dog Chef = 1er revenu ; meilleures-patees-chien = 22 clics partenaires | 20/01 → 18/02 |
| 3 | Avis et marques (et codes promo) | /chien/avis-marques | 9 300 affichages en position 22 à 31 ; cannibalisation marque / code promo déjà vue | 19/02 → 20/03 |
| 4 | Races | /chien/race | plan « Races (longue traîne) » du 19/12 ; 5 600 affichages, position 21 | 21/03 → 19/04 |
| 5 | « Peut-il manger » | /chien/fruit (et légumes, viandes) | déjà position 10 : entretien | ensuite |
| 6 | Urgences | /chien/urgences | déjà position 9,7 | entretien seulement |
| 7 | Santé et compléments | /complements-alimentaires-chien | position 35, peu de revenu | plus tard |

Exceptions permises pendant le cluster actif : une urgence vraie (aliment toxique dont on parle dans l'actualité) et les
saisons (Noël, Nouvel An, Black Friday). Les Actualités (`toutou-actu`) gardent leur rythme : elles ne sont pas concernées.

## Revue
Le 19/01/2027 : affichages, clics et positions des pages du tableau « Filles existantes » contre ce relevé ; passer aux pâtées
ou prolonger de 15 jours si le pilier n'a pas gagné 10 places.
