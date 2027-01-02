# Plan éditorial par outil (2026-11-03)

Demande du propriétaire : un maximum d'articles de blog qui mènent vers les outils et la création de compte, pour le maillage interne. La tâche de nuit (`deploy/new-article-prompt.md`) prend le premier sujet non coché de cette liste, vérifie la demande et l'absence de doublon, écrit l'article, pose **un** encart `<ToolCta tool="…" />` vers l'outil de la section, puis coche le sujet ici (`[x]` + slug).

Règles :
- Un sujet = une requête réelle (vérifiée par WebSearch : autocomplétion, « Autres questions posées »). Si la requête est déjà couverte par un article existant, cocher `[~]` avec le slug existant et passer au suivant : la réécriture SEO le renforcera.
- L'encart outil se place juste après la section qui pose la question à laquelle l'outil répond, jamais en tête d'article. Aucun autre encart ajouté à la main.
- Un outil absent de `components/outils/tool-list.ts` (ex. fiche de garde tant qu'elle n'est pas en ligne) : sauter ses sujets jusqu'à sa mise en ligne.
- Liens internes : vers l'outil, vers 2 à 4 articles proches, et depuis 1 à 2 articles existants vers le nouvel article (ajout d'une phrase naturelle).

## Cluster actif : « Quelles croquettes pour mon chien ? » (20/12/2026 → 19/01/2027)

Règle du propriétaire du 20/12/2026 (cluster par cluster). Pilier, filles, doublons et chiffres : `docs/clusters.md`. Tant que cette section a un sujet non coché, les articles de 7 h et de 20 h la prennent d'abord (`deploy/new-article-prompt.md`, « Choisir le sujet »). Mêmes règles que le reste du fichier : requête réelle vérifiée, `grep -ril` avant d'écrire ; doublon → `[~]` avec le slug existant. Chaque article du cluster : lien vers `/meilleures-croquettes` dans le TL;DR ou la première section, lien vers le classement du profil (`lib/scanner/rankings.ts`), lien vers 2 profils voisins, `<ToolCta tool="scanner" />`.

### Transactionnel (7 h)
- [x] Croquettes pour chien stérilisé ou light : quelle différence ? (croquettes light ou stérilisé, croquette light pour chien 320/mois) → guide qui relie `croquettes-chien-sterilise` et `croquettes-chien-surpoids`, `<Classement segment="sterilise" />` → croquettes-light-ou-sterilise-chien
- [~] Croquettes hypoallergéniques : lesquelles pour un chien allergique ? (croquettes hypoallergéniques pour chien 1 900/mois) → seulement si `croquettes-chien-allergique` ne vise pas déjà ce mot ; sinon `[~]` et noter « optimiser » dans le compte rendu → déjà visé par croquettes-chien-allergique (porte `<Classement segment="hypoallergeniques" />`), à optimiser (22/12)
- [ ] Puis, chaque matin, le premier sujet non coché de « Avis modèles » dont le modèle vise un profil du cluster (chiot, stérilisé, senior, petit ou grand chien, light, sans céréales, digestion sensible) ; les autres modèles attendent le cluster « Avis et marques »

### Informatif (20 h)
- [x] Quelle quantité de croquettes pour un chiot ? (quelle quantité de croquettes pour un chiot de 3 mois 260/mois, quantite croquette pour chiot 210/mois) → vérifier d'abord `alimentation-chiot-2-6-mois` ; s'il répond déjà en tête, `[~]`, outil `ration` → quantite-croquettes-chiot
- [x] À partir de quel âge donner des croquettes senior à son chien ? (croquettes senior à partir de quel âge) → relie `meilleures-croquettes-chien-senior`, pas de classement en tête → croquettes-senior-quel-age
- [~] Croquettes pour petit chien : pourquoi une croquette plus petite ? (croquette pour petit chien 390/mois) → vérifier `choisir-taille-croquettes-chien` d'abord ; relie `meilleures-croquettes-petit-chien` → déjà couvert par choisir-taille-croquettes-chien et meilleures-croquettes-petit-chien (21/12)
- [x] Mon chien est stérilisé : faut-il changer ses croquettes tout de suite ? (chien stérilisé changer croquettes) → relie `croquettes-chien-sterilise`, outil `ration` → chien-sterilise-changer-croquettes
- [x] Croquettes grand chien : ce qui change pour les articulations et l'estomac (croquettes grand chien) → relie `/meilleures-croquettes/grand-chien` ; jamais de dose de médicament → croquettes-grand-chien
- [~] Croquettes sans céréales pour chiot : bonne idée ? (croquettes sans céréales pour chiot 260/mois) → vérifier `croquettes-sans-cereales-chien` ; si une section suffit, `[~]` et la signaler à optimiser → section à ajouter dans croquettes-sans-cereales-chien (docs/clusters.md : « section, pas une page »), à optimiser (24/12)
- [x] Croquettes pour chien moyen : lesquelles et combien par jour ? (croquettes chien moyen, croquettes chien taille moyenne) → sujet ajouté le 24/12, profil sans article d'information → croquettes-chien-moyen

Liste vide : prendre une question de `milo-sujets.txt` ou `gsc-longues.txt` qui parle de croquettes selon le profil du chien ; sinon le sujet suivant du même type ailleurs dans ce fichier, et le dire dans le compte rendu.

## Avis + Maxi Zoo (`scanner`)

Demande du propriétaire (2026-11-05). Deux étages à relier : l'avis sur une marque et l'avis sur un modèle précis de cette marque. Requêtes relevées dans les suggestions Google le 2026-11-05 : 198 modèles de croquettes sur 373 y figurent. Ce test dit que Google connaît la requête, pas son volume. Toutes les pages vivent sous `/chien/avis-marques/`. Article transactionnel de 7 h (`deploy/new-article-prompt.md`).

Maillage, le point fort de ces pages :
- Une page modèle cite sa page marque dès l'introduction. Elle cite aussi 2 modèles voisins de la marque déjà publiés et, s'il existe, un duel. Si sa page marque n'existe pas, écrire d'abord la page marque.
- Chaque page marque garde une section « Quel modèle {marque} choisir ? » : à chaque nouvelle page modèle, ajouter une ligne avec le lien et le fait qui distingue la recette. Page marque non encore dotée de cette section : la créer juste avant « Questions fréquentes ».
- Les duels citent les deux pages marques, et ces pages citent le duel.

Règles de ces pages, en plus de celles du haut du fichier :
- Le ton du haut de `deploy/new-article-prompt.md` passe avant les règles ci-dessous : une page d'avis se lit avec plaisir, ce n'est pas un rapport (rappel du propriétaire, 2026-11-06).
- Partir des vraies pages produit : `node_modules/.bin/tsx scripts/maxizoo-lookup.ts royal canin mini adulte` donne les codes-barres, puis `--lire=CODE` donne la composition, l'analyse, les calories, la note du scanner, le lien exact et l'image. 15 lectures au plus par article. Page illisible : essayer une autre taille, sinon ne rien affirmer sur ce produit.
- Lire deux tailles de la même recette quand elles existent. Notes différentes de plus de 5 points : ne pas citer la note, s'en tenir à la composition, et le dire dans le compte rendu.
- Une page modèle doit dire ce que ce modèle a de propre face à ses voisins : premier ingrédient, protéines, matières grasses, calories, chien visé. Une taille de sac n'est jamais un sujet. Modèle introuvable dans l'outil, ou composition identique à un modèle déjà publié : cocher `[~]` avec la raison et passer au suivant.
- Le verdict tombe dans le TL;DR en langage courant : la note, ce qui est bien, ce qui coince. Protéines, matières grasses et calcium vont dans le tableau de la page, pas dans la phrase.
- Bloc produits, un seul, avec 1 à 3 produits : `<ProductPicks title="…"><ProductPick name="…" why="…" href="LIEN" image="IMAGE" /></ProductPicks>`, `LIEN` et `IMAGE` copiés de l'outil, jamais de lien tidd.ly ni de lien inventé. `why` donne un fait lu sur la page. Une formule vétérinaire porte `vet`.
- Recette notée sous 55 : proposer une recette Maxi Zoo notée au moins 70 et 15 points plus haut, lue avec l'outil, ou un partenaire si le sujet s'y prête.
- Jamais : faux témoignage, note d'avis clients recopiée sans la page, « notre test » ou « testé » (on lit des étiquettes, on ne nourrit pas de chiens), « recommandé par les vétérinaires » sans source, « scanné » pour un produit qu'aucun lecteur n'a scanné, promesse de soin. Prix seulement avec « relevé le {date} ».
- Requête « avis vétérinaire » : répondre à ce que disent les sources publiées et renvoyer vers le vétérinaire du chien. Le site n'a pas de vétérinaire relecteur, ne pas le laisser croire.
- Frontmatter : `category: "Avis & Comparatif"`, `categorySlug: "avis-marques"`. Couverture : un chien et sa gamelle, sans paquet, sans logo, sans nom de marque.

### Avis marques

Pages mères déjà en ligne, à doter de la section des modèles au premier modèle publié : Royal Canin, Hill's, Pro Plan, Acana, Orijen.

- [x] Edgard & Cooper : avis sur les croquettes et la composition (edgard cooper avis, avis vétérinaire) → avis-edgard-cooper
- [x] Premiere : avis sur les croquettes et les pâtées Meati (premiere croquette chien avis) → avis-premiere
- [x] Real Nature : avis sur la marque, les croquettes et la pâtée (real nature avis, real nature wilderness avis) → avis-real-nature
- [x] Select Gold : avis sur les croquettes de Maxi Zoo (select gold avis, avis vétérinaire) → avis-select-gold
- [x] Atavik : avis sur la marque (atavik avis) → avis-atavik
- [x] MultiFit : avis sur les croquettes et les pâtées (multifit avis) → avis-multifit
- [x] Eukanuba : avis sur les croquettes (eukanuba avis, avis vétérinaire) → avis-eukanuba
- [x] Carnilove : avis sur les croquettes (carnilove avis chien) → avis-carnilove
- [x] Nature's Variety : avis sur les croquettes (nature's variety chien avis) → avis-natures-variety
- [x] Pedigree : bon ou mauvais, avis sur la composition (pedigree bon ou mauvais) → avis-pedigree
- [x] Ultima chien : avis sur les croquettes (ultima chien avis vétérinaire) → avis-ultima
- [x] Advance chien : avis sur les croquettes (croquettes advance chien avis) → avis-advance
- [x] Pâtée Cesar : avis pour un chien (pâtée cesar chien avis) → avis-cesar
- [x] Dentastix : avis et composition (dentastix avis, avis vétérinaire) → avis-dentastix
- [x] Dentalife : avis et composition (avis dentalife chien) → avis-dentalife
- [x] Whimzees : avis et composition (whimzees chien avis) → avis-whimzees

### Avis modèles

Titre : « {Modèle} : avis et composition ». Les marques alternent dans la liste. Les modèles dont Google suggère déjà « … avis » passent devant dans leur marque. Les 175 autres modèles du fichier restent hors liste tant que la Search Console ne montre pas de demande.

- [~] Edgard & Cooper chiot : avis et quantités (edgard cooper chiot avis, quantité) → fiche indexée (edgard-cooper-croquettes-chiot-moyenne-taille-poulet-et-canard, edgard-cooper-chiot-grande-taille-poulet-et-canard)
- [x] Edgard & Cooper barquettes : avis sur la pâtée (edgard cooper barquette chien) → avis-edgard-cooper-barquette
- [~] Pro Plan Sensitive Digestion à l'agneau : avis (pro plan sensitive digestion agneau avis) → fiche indexée (purina-pro-plan-medium-adult-sensitive-digestion)
- [~] Select Gold Sensitive : pour quel chien (select gold sensitive chien avis) → couvert par avis-select-gold (section Sensitive) et fiches Sensitive indexées
- [~] Wilderness pâtée pour chien : avis (real nature pâtée chien avis) → fiches indexées (patees/real-nature-wilderness-…)
- [~] Premiere Meati : avis sur la pâtée (premiere meati chien) → fiches indexées (patees/premiere-meati-…)
- [~] Eukanuba Puppy : avis pour un chiot (eukanuba puppy avis) → fiche indexée (eukanuba-croquettes-chiot-taille-moyenne-poulet)
- [~] Orijen Original : avis et composition (orijen original chien) → fiche indexée (orijen-original-adult)
- [~] Royal Canin Bouledogue Français Adulte (royal canin bouledogue français adulte) → fiche indexée (royal-canin-bouledogue-francais-adult)
- [x] Pro Plan Puppy Medium Sensitive Digestion (pro plan puppy medium sensitive digestion) → avis-pro-plan-puppy-medium-sensitive-digestion
- [~] Orijen Chiot (orijen chiot) → fiche indexée (orijen-puppy)
- [~] Acana Chiot Grande Race (acana chiot grande race) → fiche indexée (acana-chiot-grande-race)
- [~] Hill's Sensitive Stomach & Skin (hill's sensitive stomach & skin) → fiche indexée (hills-science-plan-sensitive-stomach-skin-small-mini)
- [x] Real Nature Country Selection Adulte Scandinavia (real nature country selection adulte scandinavia) → avis-real-nature-country-selection-scandinavia
- [~] Eukanuba Adulte Grande Taille Poulet (eukanuba adulte grande taille poulet) → fiche indexée (eukanuba-adulte-grande-taille-poulet)
- [~] Ultima Medium Maxi Light (ultima medium maxi light) → composition illisible sur la seule fiche Maxi Zoo (7,5 kg), rien d'affirmable
- [x] Select Gold Complete Adulte Medium Poulet (select gold complete adulte medium poulet) → avis-select-gold-complete-adulte-medium-poulet
- [~] Premiere Best Meat Adulte Bœuf (premiere best meat adulte bœuf) → fiche indexée (premiere-best-meat-aliments-secs-boeuf)
- [x] Nature's Variety Healthy Grains Adulte Mini (nature's variety healthy grains adulte mini) → avis-natures-variety-healthy-grains-mini
- [~] Carnilove Active Agneau & Sanglier (carnilove active agneau & sanglier) → composition illisible sur la seule fiche Maxi Zoo (12 kg), 2026-11-29
- [x] Royal Canin Chihuahua Puppy (royal canin chihuahua puppy) → avis-royal-canin-chihuahua-puppy
- [~] Pro Plan Adult 7+ Medium (pro plan adult 7+ medium) → fiche indexée (pro-plan-adult-7-medium-large-age-defence-poulet)
- [~] Orijen Fit & Trim (orijen fit & trim) → fiche indexée (orijen-fit-trim)
- [~] Acana Light & Fit (acana light & fit) → fiche indexée (acana-light-fit)
- [~] Hill's Adult Healthy Mobility Poulet (hill's adult healthy mobility poulet) → fiche indexée (hills-science-plan-aliment-sec-healthy-mobility-medium-adult-au-poulet)
- [~] Real Nature Country Selection Irish Green (real nature country selection irish green) → fiche indexée (real-nature-country-selection-irish-green-agneau-irlandais-au-canard)
- [x] Eukanuba Breed Specific Berger Allemand (eukanuba breed specific berger allemand) → avis-eukanuba-berger-allemand
- [~] Ultima Medium Maxi Adulte Poulet (ultima medium maxi adulte poulet) → composition illisible sur la seule fiche Maxi Zoo (7,5 kg), 2026-12-07
- [~] Select Gold Complete Maxi Junior Poulet (select gold complete maxi junior poulet) → fiche indexée (select-gold-complete-maxi-junior-poulet)
- [~] Premiere Best Meat Junior Volaille (premiere best meat junior volaille) → fiche indexée (premiere-best-meat-junior-volaille)
- [x] Nature's Variety Healthy Grains Chiot Mini (nature's variety healthy grains chiot mini) → avis-natures-variety-healthy-grains-chiot-mini
- [x] Royal Canin Dermacomfort Mini (royal canin dermacomfort mini) → avis-royal-canin-dermacomfort-mini
- [~] Pro Plan Adult Large Athletic Everyday (pro plan adult large athletic everyday) → fiche indexée (purina-pro-plan-large-athletic-adult-everyday)
- [~] Orijen Senior (orijen senior) → fiche indexée (orijen-senior)
- [~] Acana Pacifica (acana pacifica) → composition illisible sur les fiches Maxi Zoo 2 kg et 11,4 kg, 2026-12-11
- [~] Hill's Mature Adult 7+ (hill's mature adult 7+) → fiche indexée (hills-science-plan-medium-mature-adult-poulet)
- [~] Real Nature Country Selection Mini Adult (real nature country selection mini adult) → fiche indexée (real-nature-country-selection-mini-adult-scandinavie)
- [~] Eukanuba Breed Specific Boxer (eukanuba breed specific boxer) → fiche indexée (eukanuba-breed-specific-boxer)
- [~] Ultima Medium Maxi Senior Poulet (ultima medium maxi senior poulet) → composition illisible sur la seule fiche Maxi Zoo (7,5 kg), 2026-12-11
- [x] Select Gold Complete Senior Maxi Poulet (select gold complete senior maxi poulet) → avis-select-gold-complete-senior-maxi-poulet
- [~] Nature's Variety Healthy Grains Mini Adulte (nature's variety healthy grains mini adulte) → déjà couvert par avis-natures-variety-healthy-grains-mini
- [x] Royal Canin Giant Chiot (royal canin giant chiot) → avis-royal-canin-giant-chiot
- [~] Pro Plan Adult Large Robust Everyday (pro plan adult large robust everyday) → fiche indexée (pro-plan-adult-large-robust-everyday-nutrition-poulet-et-riz)
- [~] Orijen Six Fish (orijen six fish) → fiche indexée (orijen-six-fish)
- [~] Acana Puppy Large Breed (acana puppy large breed) → fiche indexée (acana-puppy-large-breed)
- [~] Hill's Mature Adult Mini (hill's mature adult mini) → fiche indexée (hills-science-plan-small-mini-mature-adult-au-poulet)
- [~] Real Nature Wilderness Adulte Pure Chicken (real nature wilderness adulte pure chicken) → fiche indexée (real-nature-wilderness-chien-adulte-pure-chicken)
- [~] Eukanuba Breed Specific Golden Retriever (eukanuba breed specific golden retriever) → fiche indexée (eukanuba-breed-specific-golden-retriever)
- [~] Ultima Petit Adulte Poulet (ultima petit adulte poulet) → composition illisible sur la seule fiche Maxi Zoo (1,35 kg), 2026-12-15
- [~] Select Gold Light Mini Adulte Poulet (select gold light mini adulte poulet) → fiche indexée (select-gold-light-mini-adulte-poulet)
- [x] Nature's Variety No Grain Mini Adulte (nature's variety no grain mini adulte) → avis-natures-variety-no-grain-mini
- [x] Royal Canin Giant Junior (royal canin giant junior) → avis-royal-canin-giant-junior
- [~] Pro Plan Adult Medium Sensitive Digestion (pro plan adult medium sensitive digestion) → fiche indexée (purina-pro-plan-medium-adult-sensitive-digestion)
- [~] Orijen Small Breed (orijen small breed) → fiche indexée (orijen-small-breed)
- [~] Acana Senior (acana senior) → fiche indexée (acana-senior)
- [~] Hill's Puppy Medium Breed (hill's puppy medium breed) → fiche indexée (hills-science-plan-canine-puppy-medium-breed)
- [x] Real Nature Wilderness Adulte Pure Salmon (real nature wilderness adulte pure salmon) → avis-real-nature-wilderness-pure-salmon
- [~] Eukanuba Breed Specific Rottweiler (eukanuba breed specific rottweiler) → fiche indexée (22/12)
- [x] Ultima Petit Junior Poulet (ultima petit junior poulet) → avis-ultima-petit-junior-poulet
- [x] Royal Canin Golden Retriever Chiot (royal canin golden retriever chiot) → avis-royal-canin-golden-retriever-chiot
- [~] Pro Plan Adult Small & Mini (pro plan adult small & mini) → fiche indexée (purina-pro-plan-small-mini-adult-everyday)
- [~] Orijen Chiot Grande Race (orijen chiot grande race) → fiche indexée (orijen-puppy-large)
- [ ] Acana Adult Dog (acana adult dog)
- [~] Hill's Chiot Grande Race Poulet (hill's chiot grande race poulet) → fiche indexée (hills-chiot-de-grande-race-science-plan-au-poulet)
- [ ] Real Nature Wilderness Fresh Meat Beef (real nature wilderness fresh meat beef)
- [x] Eukanuba Breed Specific West Highland (eukanuba breed specific west highland) → avis-eukanuba-west-highland
- [x] Royal Canin Maxi Adulte (royal canin maxi adulte) → avis-royal-canin-maxi-adulte
- [~] Pro Plan Adulte Large Athletic Sensitive (pro plan adulte large athletic sensitive) → fiche indexée (pro-plan-adulte-large-athletic-sensitive-digestion, 26/12)
- [ ] Orijen Regional Red (orijen regional red)
- [x] Acana Adult Small Breed (acana adult small breed) → avis-acana-adult-small-breed
- [~] Hill's Healthy Mobility Grande Race (hill's healthy mobility grande race) → fiche indexée (hills-science-plan-healthy-mobility-grande-race-adulte-au-poulet, 27/12)
- [ ] Real Nature Wilderness Fresh Meat Turkey (real nature wilderness fresh meat turkey)
- [ ] Eukanuba Premium Working & Endurance (eukanuba premium working & endurance)
- [ ] Royal Canin Medium Adulte (royal canin medium adulte)
- [ ] Pro Plan Adulte Medium Everyday Nutrition (pro plan adulte medium everyday nutrition)
- [~] Orijen Small Breed Marine Adult (orijen small breed marine adult) → fiche indexée (orijen-small-breed-marine-adult-saumon-hareng, 27/12)
- [~] Acana Adulte Grande Race (acana adulte grande race) → fiche indexée (acana-adulte-grande-race, 27/12)
- [ ] Hill's Healthy Mobility Medium Adult (hill's healthy mobility medium adult)
- [~] Real Nature Wilderness Junior Pure Chicken (real nature wilderness junior pure chicken) → fiche indexée (real-nature-wilderness-junior-pure-chicken, 27/12)
- [~] Eukanuba Weight Control Medium Breed (eukanuba weight control medium breed) → fiche indexée (eukanuba-weight-control-medium-breed, 27/12)
- [~] Royal Canin Medium Chiot (royal canin medium chiot) → fiche indexée (royal-canin-medium-puppy, 27/12)
- [ ] Pro Plan Adulte Medium Sensitive Skin (pro plan adulte medium sensitive skin)
- [ ] Orijen Tundra (orijen tundra)
- [~] Acana Chiot Petite Race (acana chiot petite race) → fiche indexée (acana-chiot-petite-race, 27/12)
- [ ] Hill's Hypoallergenic Medium Adult Saumon (hill's hypoallergenic medium adult saumon)
- [~] Real Nature Wilderness Junior True Country (real nature wilderness junior true country) → fiche indexée (real-nature-wilderness-junior-true-country-poulet-au-poisson, 28/12)
- [x] Royal Canin Medium Starter (royal canin medium starter) → avis-royal-canin-medium-starter
- [ ] Pro Plan All Sizes Adult Dog (pro plan all sizes adult dog)
- [ ] Acana Classic Red (acana classic red)
- [~] Hill's Large Breed Adult Poulet (hill's large breed adult poulet) → fiche indexée (hills-science-plan-large-breed-adult-poulet, 28/12)
- [~] Real Nature Wilderness Junior Wild Valley (real nature wilderness junior wild valley) → fiche indexée (real-nature-wilderness-junior-wild-valley-cheval-et-boeuf, 28/12)
- [~] Royal Canin Mini Adulte (royal canin mini adulte) → fiche indexée (royal-canin-mini-adult, 28/12)
- [~] Pro Plan All Sizes Adult Light (pro plan all sizes adult light) → fiche indexée (purina-pro-plan-all-sizes-adult-light-sterilised, 28/12)
- [ ] Acana Grasslands (acana grasslands)
- [~] Hill's Large Breed Mature Adult (hill's large breed mature adult) → fiche indexée (hills-science-plan-large-breed-mature-adult-au-poulet, 28/12)
- [~] Real Nature Wilderness Maxi Junior (real nature wilderness maxi junior) → fiche indexée (real-nature-wilderness-maxi-junior-pur-canard, 28/12)
- [ ] Royal Canin Rottweiler (royal canin rottweiler)
- [x] Pro Plan Large Athletic Puppy Sensitive (pro plan large athletic puppy sensitive) → avis-pro-plan-large-athletic-puppy-sensitive-digestion
- [ ] Acana Prairie Poultry (acana prairie poultry)
- [~] Hill's Light Large Breed Adult (hill's light large breed adult) → fiche indexée (hills-science-plan-light-large-breed-adult-au-poulet, 29/12)
- [~] Real Nature Wilderness Mini Adult Green (real nature wilderness mini adult green) → fiche indexée (real-nature-wilderness-mini-adult-green-coast-canard-au-saumon-et-aux-crevettes, 29/12)
- [x] Royal Canin Sterilised Medium (royal canin sterilised medium) → avis-royal-canin-sterilised-medium
- [~] Pro Plan Large Puppy Athletic Poulet (pro plan large puppy athletic poulet) → fiche indexée (pro-plan-puppy-large-athletic-healthy-start-poulet, 30/12)
- [~] Acana Recette Chiot (acana recette chiot) → fiche indexée (acana-recette-pour-chiot, 30/12)
- [~] Hill's Light Medium Mature Adult (hill's light medium mature adult) → fiche indexée (hills-science-plan-light-medium-mature-adult-au-poulet, 30/12)
- [~] Real Nature Wilderness Senior Dark Fjord (real nature wilderness senior dark fjord) → fiche indexée (real-nature-wilderness-senior-dark-fjord-cerf-et-saumon, 30/12)
- [x] Royal Canin Adult X Small (royal canin adult x small) → avis-royal-canin-x-small-adult
- [~] Pro Plan Large Robust Puppy Poulet (pro plan large robust puppy poulet) → fiche indexée (pro-plan-chien-large-robust-puppy-riche-en-poulet, 01/01)
- [ ] Acana Wild Prairie (acana wild prairie)
- [~] Hill's Light Small & Mini (hill's light small & mini) → fiche indexée (hills-science-plan-light-small-mini-adult-au-poulet, 01/01)
- [~] Real Nature Wilderness Senior Pure Beef (real nature wilderness senior pure beef) → fiche indexée (real-nature-wilderness-senior-pure-beef, 01/01)
- [ ] Royal Canin Beagle Adulte (royal canin beagle adulte)
- [ ] Pro Plan Medium & Large Adult (pro plan medium & large adult)
- [ ] Hill's Medium Adult 1-6 (hill's medium adult 1-6)
- [~] Real Nature Wilderness Senior Pure Chicken (real nature wilderness senior pure chicken) → fiche indexée (real-nature-wilderness-senior-pure-chicken, 01/01)
- [ ] Royal Canin Berger Allemand Adulte (royal canin berger allemand adulte)
- [~] Pro Plan Puppy Large Athletic Healthy (pro plan puppy large athletic healthy) → fiche indexée (pro-plan-puppy-large-athletic-healthy-start-poulet, 01/01)
- [ ] Hill's Medium Adulte Poulet (hill's medium adulte poulet)
- [~] Real Nature Wilderness Senior True Country (real nature wilderness senior true country) → fiche indexée (real-nature-wilderness-senior-true-country-poulet-au-poisson, 01/01)
- [x] Royal Canin Berger Allemand Chiot (royal canin berger allemand chiot) → avis-royal-canin-berger-allemand-chiot
- [~] Pro Plan Puppy Medium Healthy Start (pro plan puppy medium healthy start) → fiche indexée (pro-plan-puppy-medium-healthy-start-poulet, 02/01)
- [~] Hill's Medium Chiot Poulet (hill's medium chiot poulet) → fiche indexée (hills-science-plan-medium-puppy-poulet, 02/01)
- [~] Real Nature Wilderness Wild Valley Senior (real nature wilderness wild valley senior) → fiche indexée (real-nature-wilderness-wild-valley-senior, 02/01)
- [x] Royal Canin Bichon Frise Adulte (royal canin bichon frise adulte) → avis-royal-canin-bichon-frise-adulte
- [ ] Pro Plan Puppy Medium Sensitive Skin (pro plan puppy medium sensitive skin)
- [ ] Hill's Oral Care Adult Poulet (hill's oral care adult poulet)
- [ ] Royal Canin Boxer Adulte (royal canin boxer adulte)
- [ ] Pro Plan Small & Mini Puppy (pro plan small & mini puppy)
- [ ] Hill's Perfect Digestion Medium Adult (hill's perfect digestion medium adult)
- [ ] Royal Canin Boxer Chiot (royal canin boxer chiot)
- [ ] Hill's Perfect Digestion Small & Mini (hill's perfect digestion small & mini)
- [ ] Royal Canin Bulldog Adulte (royal canin bulldog adulte)
- [ ] Hill's Perfect Weight & Active (hill's perfect weight & active)
- [ ] Royal Canin Caniche Adulte (royal canin caniche adulte)
- [ ] Hill's Perfect Weight Active Mobility (hill's perfect weight active mobility)
- [ ] Royal Canin Carlin Adulte (royal canin carlin adulte)
- [ ] Hill's Perfect Weight Medium Adult (hill's perfect weight medium adult)
- [ ] Royal Canin Carlin Chiot (royal canin carlin chiot)
- [ ] Hill's Puppy Large Breed Chicken (hill's puppy large breed chicken)
- [ ] Royal Canin Cavalier King Charles Adulte (royal canin cavalier king charles adulte)
- [ ] Hill's Senior Small & Mini (hill's senior small & mini)
- [ ] Royal Canin Cavalier King Charles Chiot (royal canin cavalier king charles chiot)
- [ ] Hill's Senior Vitality Medium Mature (hill's senior vitality medium mature)
- [ ] Royal Canin Chihuahua Adulte (royal canin chihuahua adulte)
- [ ] Hill's Small & Mini Adult (hill's small & mini adult)
- [ ] Royal Canin Chiot Yorkshire Terrier (royal canin chiot yorkshire terrier)
- [ ] Hill's Small & Mini Mature (hill's small & mini mature)
- [ ] Royal Canin Club Special Performance Adulte (royal canin club special performance adulte)
- [ ] Hill's Small & Mini Puppy (hill's small & mini puppy)
- [ ] Royal Canin Cocker Adulte (royal canin cocker adulte)
- [ ] Royal Canin Cocker Chiot (royal canin cocker chiot)
- [ ] Royal Canin Dalmatian Puppy (royal canin dalmatian puppy)
- [ ] Royal Canin Dalmatien Adulte (royal canin dalmatien adulte)
- [ ] Royal Canin Dental Care Maxi (royal canin dental care maxi)
- [ ] Royal Canin Dental Care Medium (royal canin dental care medium)
- [ ] Royal Canin Dermacomfort Maxi (royal canin dermacomfort maxi)
- [ ] Royal Canin Dermacomfort Medium (royal canin dermacomfort medium)
- [ ] Royal Canin Digestive Care Maxi (royal canin digestive care maxi)
- [ ] Royal Canin Digestive Care Medium (royal canin digestive care medium)
- [ ] Royal Canin Digestive Care Mini (royal canin digestive care mini)
- [ ] Royal Canin Energy 4100 Agility (royal canin energy 4100 agility)
- [ ] Royal Canin Exigent Mini (royal canin exigent mini)
- [ ] Royal Canin Giant Adult (royal canin giant adult)
- [ ] Royal Canin Giant Starter (royal canin giant starter)
- [ ] Royal Canin Golden Retriever Adulte (royal canin golden retriever adulte)
- [ ] Royal Canin Labrador Adulte Stérilisé (royal canin labrador adulte stérilisé)
- [ ] Royal Canin Labrador Retriever 5+ Adult (royal canin labrador retriever 5+ adult)
- [ ] Royal Canin Labrador Retriever Adulte (royal canin labrador retriever adulte)
- [ ] Royal Canin Labrador Retriever Chiot (royal canin labrador retriever chiot)
- [ ] Royal Canin Light Weight Care Medium (royal canin light weight care medium)
- [ ] Royal Canin Light Weight Care Mini (royal canin light weight care mini)
- [ ] Royal Canin Maltese Adult (royal canin maltese adult)
- [ ] Royal Canin Maxi Adult 5+ (royal canin maxi adult 5+)
- [ ] Royal Canin Maxi Ageing 8+ (royal canin maxi ageing 8+)
- [ ] Royal Canin Maxi Chiot (royal canin maxi chiot)
- [ ] Royal Canin Maxi Joint Care (royal canin maxi joint care)
- [ ] Royal Canin Maxi Starter (royal canin maxi starter)
- [ ] Royal Canin Medium Adult 7+ (royal canin medium adult 7+)
- [ ] Royal Canin Medium Ageing 10+ (royal canin medium ageing 10+)
- [ ] Royal Canin Mini Adult 8+ (royal canin mini adult 8+)
- [ ] Royal Canin Mini Ageing 12+ (royal canin mini ageing 12+)
- [ ] Royal Canin Mini Chiot (royal canin mini chiot)
- [ ] Royal Canin Mini Starter (royal canin mini starter)
- [ ] Royal Canin Pomeranian Adult (royal canin pomeranian adult)
- [ ] Royal Canin Poodle Puppy (royal canin poodle puppy)
- [ ] Royal Canin Relax Care Maxi (royal canin relax care maxi)
- [ ] Royal Canin Relax Care Medium (royal canin relax care medium)
- [ ] Royal Canin Relax Care Mini (royal canin relax care mini)
- [ ] Royal Canin Rottweiler Puppy (royal canin rottweiler puppy)
- [ ] Royal Canin Shih Tzu Adulte (royal canin shih tzu adulte)
- [ ] Royal Canin Shih Tzu Puppy (royal canin shih tzu puppy)
- [ ] Royal Canin Sterilised Maxi (royal canin sterilised maxi)
- [ ] Royal Canin Sterilised Mini (royal canin sterilised mini)
- [ ] Royal Canin Teckel Adulte (royal canin teckel adulte)
- [ ] Royal Canin Teckel Chiot (royal canin teckel chiot)
- [ ] Royal Canin Urinary Care Mini (royal canin urinary care mini)
- [ ] Royal Canin West Highland White Terrier (royal canin west highland white terrier)
- [ ] Royal Canin X Small Adult 8+ (royal canin x small adult 8+)
- [ ] Royal Canin X Small Ageing 12+ (royal canin x small ageing 12+)
- [ ] Royal Canin X Small Chiot (royal canin x small chiot)
- [ ] Royal Canin X Small Sterilised (royal canin x small sterilised)
- [ ] Royal Canin Yorkshire Terrier 8+ (royal canin yorkshire terrier 8+)
- [ ] Royal Canin Yorkshire Terrier Adult (royal canin yorkshire terrier adult)

### Duels et besoins

- [x] Royal Canin ou Pro Plan : lequel choisir pour son chien (royal canin ou proplan chien) → royal-canin-vs-pro-plan
- [x] Quelles croquettes choisir chez Maxi Zoo (croquettes maxi zoo chien) → quelles-croquettes-choisir-maxi-zoo
- [x] Orijen ou Acana : quelles différences (orijen ou acana) → orijen-vs-acana
- [x] Royal Canin ou Hill's : lequel choisir (royal canin ou hills) → royal-canin-vs-hills
- [x] Pro Plan ou Hill's : lequel choisir (hill's ou proplan) → pro-plan-vs-hills
- [~] Select Gold, Real Nature, Premiere : quelles différences entre les marques de Maxi Zoo (croquettes maxi zoo select gold, wilderness) → quelles-croquettes-choisir-maxi-zoo (déjà couvert : tableau des marques maison et liens vers leurs avis)
- [x] Eukanuba ou Pro Plan : lequel choisir (eukanuba ou proplan) → eukanuba-vs-pro-plan
- [x] Edgard & Cooper ou Royal Canin : lequel choisir (edgard cooper vs royal canin) → edgard-cooper-vs-royal-canin
- [ ] Croquettes hypoallergéniques pour chien : avis et lecture de l'étiquette (croquettes hypoallergéniques chien avis)
- [ ] Eukanuba ou Hill's : lequel choisir (eukanuba ou hill's)
- [ ] Select Gold ou Royal Canin : lequel choisir (select gold ou royal canin)
- [ ] Acana ou Royal Canin : lequel choisir (acana ou royal canin)
- [ ] Carnilove ou Orijen : lequel choisir (carnilove ou orijen)
- [ ] Carnilove ou Wilderness : lequel choisir (carnilove ou wilderness)
- [ ] Dentastix ou Dentalife : lequel choisir (dentastix ou dentalife)

## Compléments Maxi Zoo (`scanner`)

Demande du propriétaire (2026-11-05). Requêtes relevées dans les suggestions Google le 2026-11-05. Environ 30 compléments pour chien dans le fichier Maxi Zoo (PetBalance, Premiere, Beaphar, Canosept, FortiFlora). Article transactionnel.

Règles de ces pages, en plus de celles de « Avis + Maxi Zoo » :
- Pas de note ni de classement : le barème du scanner vise les aliments. On présente une sélection, avec ce que contient le produit et à qui il s'adresse.
- `node_modules/.bin/tsx scripts/maxizoo-lookup.ts petbalance articulations` donne les produits et, avec `--lire=CODE`, le lien exact et l'image. Sur un complément, `--lire` s'arrête souvent après le lien : lire la composition sur la page indiquée par WebFetch, et ne rien affirmer si elle est absente.
- Un complément ne soigne pas : jamais de promesse de guérison, efficacité dite telle que les études la montrent, dose et contre-indications exactes, avis du vétérinaire pour un chien malade, gestant ou sous traitement. Chiot : jamais de calcium ajouté à un aliment complet sans avis vétérinaire.
- Maillage : la page centrale liste les pages par besoin et les articles par ingrédient (`huile-saumon-chien-bienfaits-dosage`, `probiotiques-chien-bienfaits-dosage`, `glucosamine-chondroitine-chien-articulations`, `omega-3-chien-comparatif-sources`, `levure-de-biere-chien-bienfaits-dosage`, `spiruline-chien-bienfaits-dosage`, `collagene-chien-bienfaits-dosage`, `curcuma-chien-bienfaits-dosage`, `huile-de-coco-chien-bienfaits-dosage`). Chaque nouvelle page les cite et leur ajoute, si le produit s'y prête, un bloc `<ProductPicks>` et un lien vers la page centrale.
- Barre collante : si un produit Maxi Zoo correspond exactement au sujet, ajouter au frontmatter `stickyProduct:` avec `name` (court) et `url` (lien de l'outil), et un bloc `<ProductPicks>` avant la FAQ. Aucun produit exact : pas de barre. Jamais sur une page d'urgence ou de maladie grave.
- Frontmatter : même `category` et `categorySlug` que `huile-saumon-chien-bienfaits-dosage`. Une page par besoin, jamais par taille de flacon.

- [x] Complément alimentaire pour chien : lesquels servent vraiment (meilleur complement alimentaire chien) : page centrale, à écrire en premier → complement-alimentaire-chien
- [x] Complément alimentaire pour les articulations du chien (complement alimentaire articulation chien, maxi zoo) → complement-alimentaire-articulation-chien
- [x] Complément alimentaire contre les démangeaisons du chien (meilleur complement alimentaire chien demangeaison) → complement-alimentaire-chien-demangeaisons
- [x] Complément alimentaire pour chien senior (meilleur complement alimentaire chien senior) → complement-alimentaire-chien-senior
- [ ] Complément alimentaire pour chien arthrosique (complément alimentaire chien arthrose)
- [ ] FortiFlora pour chien : avis et dosage (probiotique chien fortiflora)
- [ ] Complément alimentaire pour le pelage du chien (complement alimentaire pelage chien)
- [ ] Complément pour la digestion du chien (complement alimentaire digestion chien)
- [ ] Apaisant naturel pour chien : ce qui marche (calmant naturel chien, apaisant naturel chien)
- [ ] Complément alimentaire pour faire grossir un chien (complément alimentaire chien prise de poids)
- [ ] Complément alimentaire pour chiot : faut-il en donner (complément alimentaire chiot)
- [ ] Huile de saumon de Maxi Zoo : laquelle choisir (huile de saumon chien maxi zoo)

## Friandises Franklin (`scanner`)

Demande du propriétaire (2026-11-03). Marque partenaire : Franklin Pet Food (lien de `data/brands.ts`). Prix et compositions relevés sur franklinpetfood.com le jour de la rédaction, jamais de mémoire. Encart vers le scanner (les friandises y sont notées) et lien vers `/croquettes/friandises`. Sujet « calendrier de l'Avent » à publier avant le 1er décembre.

- [x] Calendrier de l'Avent pour chien : que contient-il et est-ce raisonnable (Franklin, 24 surprises) → calendrier-avent-chien
- [x] Friandises Franklin : avis et composition (sticks, viande séchée, snacks, dressage) → friandises-franklin-avis-composition
- [x] Fromage à mâcher pour chien : bon ou pas ? (nouveauté Franklin du 11/12/2026, lait de vache, peu de lactose, 7 à 15 jours de mastication, tailles S, L, XL ; requête « fromage à mâcher chien » ; lien vers la fiche Franklin du scanner, allégation tartre attribuée à la marque) — prioritaire, validé par le propriétaire le 11/12/2026 → fromage-a-macher-chien
- [ ] Sticks dentaires pour chien : servent-ils vraiment (sticks menthe et sauge, fromage, beurre de cacahuète)
- [ ] Friandises de dressage pour chien : lesquelles choisir et combien par séance
- [ ] Viande séchée pour chien (foie de bœuf, canard, faisan) : bonne friandise ou trop riche
- [ ] Combien de friandises par jour pour un chien : la règle des 10 % des calories
- [ ] Os, poissons et sticks au collagène à mâcher : sans danger pour le chien ?

## Pépites Search Console (`ration`, sauf indication)

Validé par le propriétaire (2026-11-04), d'après l'export Search Console. Ces requêtes ont déjà des impressions, sans article dédié. Vérifier le doublon comme pour les autres sujets.

- [x] Le chien peut-il manger du paprika ? → chien-peut-manger-paprika
- [x] Le chien peut-il manger de la choucroute ? → chien-peut-manger-choucroute
- [x] Le chien peut-il manger des merguez ? → chien-peut-manger-merguez
- [x] Le chien peut-il manger du skyr ? → chien-peut-manger-skyr
- [x] Mon chien ne mange plus et reste couché : que faire ? (`bien-nourri`) → chien-ne-mange-plus-reste-couche
- [~] Ultra Premium Direct ou Franklin Pet Food : lequel choisir ? (`quiz`) → franklin-vs-ultra-premium-direct (duel déjà en ligne sous /chien/marque)
- [x] Le chien peut-il manger du curry ? → chien-peut-manger-curry
- [~] Le chien peut-il manger des châtaignes ? → chataignes-marrons-inde-chien-difference-danger (déjà couvert, renforcé par la file de réécriture)
- [x] Le chien peut-il manger du ketchup ? → chien-peut-manger-ketchup

## Repas frais (`ration`, sauf indication)

Validé par le propriétaire (2026-11-07) : un client Dog Chef rapporte 50 €, Franklin 10 €. Sujets où un repas frais livré répond vraiment à la question. Vérifier la requête (WebSearch) et le doublon (`ls content/blog`, `grep -ril`) : `repas-frais-vs-croquettes-chien`, `ration-menagere-chien-guide-recettes`, `transition-alimentaire-chien`, `alimentation-barf-chien-guide-complet` et les duels `dog-chef-vs-*` existent déjà. Encadré `BrandCTA` Dog Chef là où il répond, Franklin en solution croquettes ; pas de note inventée pour Dog Chef, absent du scanner.

- [~] Elmut ou Dog Chef : lequel choisir ? (`quiz`) → déjà couvert par le duel /chien/marque/elmut-vs-dog-chef (content/comparatifs), à renforcer plutôt que doubler ; · « elmut ou dog chef » 141 affichages par mois, position 8,6 sur `/comparateur` ; slug `elmut-vs-dog-chef`, catégorie avis-marques, comparaison factuelle (prix par gabarit tirés de `data/brand-content.ts`, recettes, livraison, engagement), un `BrandCTA` par marque, Dog Chef en encadré principal
- [x] Combien coûte un repas frais pour chien par mois ? (`budget`) → prix-repas-frais-chien-par-mois
- [x] Repas frais pour chiot : à partir de quel âge et combien ? → repas-frais-chiot-age-quantite
- [x] Repas frais pour chien âgé : est-ce mieux que les croquettes ? → repas-frais-chien-senior
- [ ] Repas frais pour chien stérilisé ou en surpoids : comment doser ?
- [ ] Mon chien ne finit jamais sa gamelle : faut-il changer d'aliment ? (`bien-nourri`)
- [ ] Combien de temps se garde un repas frais pour chien au frigo ?
- [ ] Repas frais livré pour chien : comment ça marche ?
- [ ] Dog Chef ou Dogfy Diet : lequel choisir ? (`quiz`)
- [ ] Dog Chef ou Ultra Premium Direct : repas frais ou croquettes premium ? (`quiz`)
- [ ] Repas frais pour chien allergique : une seule protéine, ça change quoi ?

## Races (longue traîne, `ration`)

Sujets tirés de `docs/arbo-race.md` (19/12/2026). Une question par article, lien vers la page mère de la race en haut, renvoi au vétérinaire pour la santé, pas de dose de médicament. Les sujets d'éducation et de vie quotidienne attendent leur catégorie (voir `docs/arbo-race.md`) : tant qu'elle n'existe pas, coche-les `[~] catégorie à créer` et passe au suivant.

- [ ] Combien de croquettes par jour pour un spitz nain ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Mon spitz nain ne mange plus : que faire ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Quel est le poids idéal d'un spitz nain ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Pourquoi mon spitz nain tousse comme une oie ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Comment empêcher un spitz nain d'aboyer ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Comment éduquer un spitz nain chiot ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Comment brosser un spitz nain pendant la mue ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Combien coûte un spitz nain par mois ? (race : Spitz nain, page mère /chien/race/nourriture-spitz-nain)
- [ ] Quelles croquettes pour un westie qui se gratte ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Combien de grammes de croquettes pour un westie ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Pourquoi mon westie a la peau rouge ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Quelle est l'espérance de vie d'un westie ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Comment éduquer un westie têtu ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Pourquoi mon westie creuse partout ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Comment garder un westie bien blanc ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Westie en appartement : est-ce possible ? (race : Westie, page mère /chien/race/nourriture-westie)
- [ ] Combien de repas par jour pour un chihuahua ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Mon chihuahua refuse ses croquettes : que faire ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Quel est le poids idéal d'un chihuahua ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Hypoglycémie du chiot chihuahua : quels signes surveiller ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Pourquoi mon chihuahua tremble ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Comment apprendre la propreté à un chihuahua ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Faut-il un manteau à un chihuahua en hiver ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Combien de temps promener un chihuahua ? (race : Chihuahua, page mère /chien/race/nourriture-chihuahua)
- [ ] Combien mange un patou par jour ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Quelles croquettes pour un chiot patou ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Quel est le poids d'un patou adulte ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Comment éviter la torsion d'estomac chez le patou ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Comment éduquer un patou ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Pourquoi mon patou aboie la nuit ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Un patou peut-il vivre en maison sans troupeau ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Combien coûte l'entretien d'un patou par an ? (race : Patou (Montagne des Pyrénées), page mère /chien/race/nourriture-patou-montagne-pyrenees)
- [ ] Combien de croquettes pour un cavalier king charles ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Quelles friandises pour un cavalier king charles qui grossit ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Quel est le poids idéal d'un cavalier king charles ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Souffle au cœur du cavalier king charles : que faut-il savoir ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Comment éduquer un cavalier king charles ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Un cavalier king charles peut-il rester seul ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Comment entretenir les oreilles d'un cavalier king charles ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Cavalier king charles et enfants : bonne idée ? (race : Cavalier King Charles, page mère /chien/race/nourriture-cavalier-king-charles)
- [ ] Combien de croquettes pour un corgi ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Comment faire maigrir un corgi ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Quel est le poids idéal d'un corgi ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Le corgi a-t-il souvent mal au dos ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Comment éduquer un corgi ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Pourquoi mon corgi mordille les talons ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Le corgi perd-il beaucoup de poils ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Corgi en appartement : est-ce possible ? (race : Welsh Corgi Pembroke, page mère /chien/race/nourriture-welsh-corgi-pembroke)
- [ ] Combien mange un cane corso par jour ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Quelles croquettes pour un chiot cane corso ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Quel est le poids d'un cane corso adulte ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Dysplasie de la hanche chez le cane corso : comment la limiter ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Comment éduquer un cane corso ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Le cane corso est-il dangereux ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Faut-il un permis pour un cane corso ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Combien coûte un cane corso par mois ? (race : Cane Corso, page mère /chien/race/nourriture-cane-corso)
- [ ] Combien de croquettes pour un bichon havanais ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Quelles friandises pour un bichon havanais ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Quel est le poids idéal d'un bichon havanais ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Pourquoi mon bichon havanais a les yeux qui coulent ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Comment éduquer un bichon havanais ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Un bichon havanais peut-il rester seul la journée ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Comment toiletter un bichon havanais ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Le bichon havanais perd-il ses poils ? (race : Bichon havanais, page mère /chien/race/nourriture-bichon-havanais)
- [ ] Combien de croquettes pour un berger australien ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Quelles croquettes pour un chiot berger australien ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Quel est le poids idéal d'un berger australien ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Gène MDR1 du berger australien : quels médicaments éviter ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Comment éduquer un berger australien ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Comment occuper un berger australien qui s'ennuie ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Combien de temps promener un berger australien ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Berger australien en appartement : est-ce possible ? (race : Berger australien, page mère /chien/race/nourriture-berger-australien)
- [ ] Combien de croquettes pour un schnauzer nain ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Quelle alimentation pauvre en graisses pour un schnauzer nain ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Quel est le poids idéal d'un schnauzer nain ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Pancréatite du schnauzer nain : quels signes surveiller ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Comment éduquer un schnauzer nain ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Comment empêcher un schnauzer nain d'aboyer ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Comment toiletter un schnauzer nain ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)
- [ ] Le schnauzer nain perd-il ses poils ? (race : Schnauzer nain, page mère /chien/race/nourriture-schnauzer-nain)

## Fiche de garde (`fiche-de-garde`) et voyage

- [x] Partir en vacances avec son chien : la liste de ce qu'il faut emporter (alimentation, eau, papiers) → partir-vacances-chien-liste-a-emporter
- [x] Prendre l'avion avec son chien : repas avant le vol, jeûne, eau → chien-avion-repas-avant-vol
- [ ] Voyager en train avec son chien : repas, eau, friandises pendant le trajet
- [ ] Mettre son chien en pension : que donner, faut-il apporter ses croquettes
- [ ] Faire garder son chien par un proche : les consignes à laisser
- [ ] Pet sitter à domicile : quelles consignes écrire pour les repas
- [ ] Chien qui ne mange plus quand on part : pourquoi et que faire
- [ ] Changer d'eau en voyage : diarrhée du chien, comment l'éviter
- [ ] Partir en camping ou en van avec son chien : repas et conservation des aliments
- [ ] Voyager à l'étranger avec son chien : nourriture autorisée à la frontière (UE, Suisse, Royaume-Uni)

## Ration (`ration`)

- [x] Combien de croquettes pour un chien de 10 kg (puis 5, 20, 30 kg : un article par poids si la demande existe) → combien-croquettes-chien-10-kg
- [~] Combien de repas par jour pour un chien adulte → combien-fois-par-jour-donner-manger-chien
- [~] Mon chien a toujours faim : ration trop faible ou habitude → chien-toujours-faim-causes-solutions
- [~] Ration d'un chien stérilisé : de combien baisser → croquettes-chien-sterilise (section quantité)
- [~] Mélanger croquettes et pâtée : comment calculer la ration → quelle-quantite-patee-chien-par-jour (section ration mixte)
- [~] Ration d'un chien sportif ou de travail en saison → alimentation-chien-sportif-avant-apres-effort
- [~] Ration d'une chienne gestante ou allaitante → alimentation-chienne-gestante-allaitante

## Poids idéal (`poids`)

- [x] Poids idéal d'un chien : comment savoir s'il est trop gros (note d'état corporel) → comment-savoir-si-chien-trop-gros
- [~] Mon chien a grossi après la stérilisation → croquettes-chien-sterilise (section prise de poids)
- [x] Perte de poids soudaine chez le chien : quand s'inquiéter → chien-maigrit-perte-de-poids
- [ ] Faire grossir un chien trop maigre sans le rendre malade
- [ ] Courbe de croissance du chiot : poids adulte selon la race
- [ ] Peser son chien à la maison sans balance pour animaux

## Bilan « Est-il bien nourri ? » (`bien-nourri`)

- [x] Signes qu'un chien est bien nourri (pelage, selles, énergie) → chien-bien-nourri-signes
- [~] Poil terne chez le chien : l'alimentation est-elle en cause → alimentation-beau-pelage-chien-guide (31/12)
- [~] Chien qui mange de l'herbe : faim, carence ou habitude → chien-mange-herbe-pourquoi (31/12)
- [~] Chien qui mange ses crottes (coprophagie) : rôle de l'alimentation → coprophagie-chien-causes-solutions (31/12)
- [~] Flatulences du chien : quelle part vient de la gamelle → flatulences-chien-causes-solutions-alimentation (31/12)

## Scanner (`scanner`)

- [~] Comment savoir si des croquettes sont de bonne qualité → comprendre-etiquette-croquettes-chien
- [~] Taux de protéines idéal dans les croquettes pour chien → proteines-chien-besoins-qualite
- [~] « Sous-produits animaux » sur l'étiquette : ce que ça veut dire → comprendre-etiquette-croquettes-chien (section sous-produits)
- [x] Croquettes premium ou supermarché : la différence sur l'étiquette → croquettes-premium-ou-supermarche
- [~] Friandises pour chien : lesquelles éviter au rayon (sucre, glycérine, colorants) → friandises-naturelles-chien-guide (sections « Pourquoi choisir des friandises naturelles » et « Quelles friandises éviter absolument ? », 28/12)
- [x] Os à mâcher pour chien : peau de buffle, corne, bois de cerf, lesquels choisir → os-a-macher-chien
- [ ] Bâtonnets à mâcher et dentaires : utiles ou pas
- [ ] Pâtée pour chien : comment lire l'étiquette et comparer avec des croquettes

## Âge humain (`age`)

- [~] À quel âge un chien est-il senior selon sa taille → alimentation-chien-senior-guide (section « À quel âge un chien devient-il senior ? »)
- [~] Alimentation du chien âgé de plus de 10 ans → alimentation-chien-senior-guide
- [~] Quand passer des croquettes chiot aux croquettes adulte → alimentation-chiot-6-12-mois
- [x] Espérance de vie du chien selon la race et le poids → esperance-vie-chien-race-poids

## Budget et coût (`budget`, `cout`)

- [x] Combien coûte un chien par an (alimentation, vétérinaire, assurance) → combien-coute-chien-par-an
- [ ] Croquettes pas chères mais de qualité : comment choisir
- [ ] Repas frais livrés : le vrai prix par jour selon le poids
- [ ] Acheter ses croquettes en gros : économie réelle et conservation

## Test « Quelle marque lui correspond ? » (`quiz`)

- [~] Changer de croquettes : la transition alimentaire jour par jour → transition-alimentaire-chien
- [~] Croquettes pour chien sensible de l'estomac : comment choisir → croquettes-chien-digestion-sensible
- [x] Quelles croquettes pour un chiot de petite race → croquettes-chiot-petite-race
