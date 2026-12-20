# Décisions — Toutou Gourmet

## Tranchées

- [x] Framework : Next.js 16.4.4 (depuis le 2026-11-02, avant 16.1.6) — jamais downgrader · mise à jour via PR dédiée uniquement
- [x] React : 19.2.3
- [x] Langage : TypeScript strict — jamais de `any`
- [x] Déploiement : Vercel · région auto · GitHub Actions CI (à configurer)
- [x] Styling : Tailwind v4 + variables CSS obligatoires — coexistence `@theme inline` + `:root`
- [x] Dark mode : non implémenté — V2 · next-themes prévu si décidé
- [x] Langue : français à la racine, anglais sous `/en` (V2, voir « V2 — structure multilingue »)
- [x] Budget JS : objectif 80kb First Load gzippé (à surveiller avec `next build`)
- [x] CSP : `unsafe-eval` activé dans script-src — voir exception ci-dessous
- [x] Analytics : tableau de bord maison (`analytics.*` dans PostgreSQL, `/tableau-de-bord`) + GA4 · Plausible et Vercel Analytics abandonnés (voir « V2 — sortie des services tiers hérités de Vercel »)
- [x] Sitemap : route handlers maison, un sitemap par type de page sous l'index `/sitemap.xml` (2026-11-03, remplace next-sitemap, voir « Sitemaps par type de page »)
- [x] MDX : @next/mdx + next-mdx-remote + gray-matter + rehype-pretty-code
- [x] Icons : lucide-react — SVG uniquement, pas d'icon font
- [x] Animations : framer-motion 12 — wrappers décoratifs uniquement
- [x] Forms : react-hook-form + zod
- [x] UI primitives : @radix-ui (accordion, dialog, slot)
- [x] Polices : Fraunces (titres, 700+900) + DM_Sans (corps, 400+500+600) — voir exception ci-dessous. Déclarées dans `lib/fonts.ts` ; `adjustFontFallback: true` y est écrit explicitement (c'est déjà la valeur par défaut de next/font/google : la « dette » notée n'en était pas une)
- [x] Google Indexing API : soumission automatique via `/api/indexing` (Vercel) + `scripts/submit-indexing.mjs` (Node zéro-dep) + `.github/workflows/indexing.yml` (trigger push sur `content/**.mdx`) — URLs canoniques construites depuis le frontmatter `categorySlug` pour éviter les mismatches · quota Google 200/jour respecté côté route
- [x] **Redesign V2 — direction visuelle (2026-04-24)** : style "photo réaliste + illustration peinte par-dessus" (refs Oatly, Liquid Death, Partake Foods). Base photo lifestyle cream + couche décorative hand-drawn (contour noir `#1A1109`, aplats pill colors). 6 éléments signatures figés : confetti géométrique, chapeau de fête, gamelle dessinée, os stylisé, étoile scintillante, empreinte de patte. Prompt système unique `docs/prompts/gemini-image-system.md`, évolution par PR dédiée avec regénération complète.
- [x] **Redesign V2 — génération images (2026-04-24)** : Gemini 2.5 Flash Image (Nano Banana) via `@google/generative-ai`, 25 slots définis dans `data/images-manifest.ts`, 3 variantes par slot lors du premier run (choix humain), export WebP 1600w + 800w via `sharp` (objectif < 200 Ko pour PSI). Tons alignés aux pill colors existantes du design system (rose `#FFD6E3`, bleu `#C8DCFF`, ambre `#FFE8B5`, vert `#C2F0D5`).
- [x] **Redesign V2 — marques partenaires (2026-04-24, màj 2026-05-25)** : les 4 cartes marques (Franklin, Elmut, Ultra Premium Direct, Dog Chef) n'imitent **pas** les packshots réels. Chaque image évoque la catégorie (croquettes mono-protéine / repas frais cuisinés / croquettes vente directe / repas frais sur-mesure) via une scène moodboard neutre, sans logo ni packaging reconnaissable. Décision pour éviter tout risque légal/ayants droit. Les vrais visuels marques pourront arriver en V2+ sur les fiches produits via accord affilié formel. **Note màj 2026-05-25** : Petty Well a été remplacé par Ultra Premium Direct (nouveau partenariat affilié, cf. commit a6eb6cf).
- [x] **Redesign V2 — tone par catégorie de contenu (2026-04-24)** : Nutrition → ambre, Santé → vert, Alimentation → rose, Comportement → bleu, Enquêtes → ambre + accent orange, Urgences → rose + sparkle orange, Avis marques → bleu, Par race → ambre. Le ton guide Gemini à la génération **et** le composant `<IllustratedImage>` (overlay runtime) au rendu.

- [x] **SEO V2 — une page par question, fan-out IA (2026-10-28)** : pas de migration d'URL, les articles existants sont enrichis sur place. Chaque page couvre les sous-questions du fan-out (chien, aliment, quantité, situation, pourquoi, alternatives) avec un tableau par gabarit qui nomme des races. Pas de pages « [race] peut-il manger [X] » en masse (risque scaled content abuse + cannibalisation) : page dédiée seulement si facteur de race documenté et demande mesurée. Réécriture de 2 articles existants par jour via tâche planifiée, file `docs/seo-rewrite-queue.md`.

- [x] **V2 — infra (2026-11-01)** : V2 construite sur la branche `v2`, hébergée sur Vercel (plan Pro) avec Neon Postgres UE, Better Auth, Cloudflare R2 UE, Brevo, Vercel Cron. Aucun service propre à Vercel (KV, Blob, Edge Config) pour pouvoir migrer plus tard vers VPS OVH + Coolify en changeant seulement les variables d'environnement. Le VPS est reporté. Plan détaillé : `tasks/todo.md`.

- [x] **V2 — mode de travail (2026-11-01, remplace le déploiement par GitHub Action)** : même infra que le boulot. Le serveur de Toutou est la source du code : Claude Code tourne sur le VPS, piloté depuis l'iPhone par Remote Control (`claude remote-control` lancé comme service dans le dossier de travail) ou depuis VS Code en SSH. On construit et on relance sur place, GitHub garde une copie (push depuis le serveur). La tâche des 2 articles par jour passe sur le serveur (minuterie systemd), comme les sites EMD. Raison : travailler depuis l'iPhone avec un Claude qui agit directement sur le serveur, sans pont GitHub → VPS. Conséquences : la GitHub Action `deploy-vps.yml` est retirée ; une fois le dépôt de travail en place sur le serveur, plus aucune session cloud (ni la tâche planifiée cloud) ne pousse sur ce dépôt, sinon les deux sources divergent.

- [x] **V2 — structure multilingue (2026-11-01)** : sans bibliothèque i18n ni proxy (middleware). Les routes françaises sont dans le groupe `app/(fr)`, qui n'apparaît pas dans l'URL : aucune adresse V1 ne change (contrôle sur 788 adresses, voir PROGRESS). L'anglais vit dans `app/(en)/en`. Le layout racine `app/layout.tsx` est neutre (pas de `<html>`) et garde les métadonnées par défaut de la V1 ; chaque langue a son layout qui rend `<html lang>` via `components/layout/SiteDocument.tsx`. Textes d'interface partagés dans `lib/i18n/dictionaries.ts` (typé, chaque langue fournit toutes les clés) ; le texte propre à une page reste dans la page. Pourquoi pas next-intl : avec le français sans préfixe, il faut un proxy sur chaque requête et déplacer toutes les routes sous `[locale]`, avec un risque de rendu dynamique sur les 356 articles ; les groupes de routes gardent le rendu statique et permettent des slugs anglais (`/en/dog/...`) sans table de correspondance. next-intl reste possible au lot 8 si les messages ICU (pluriels) deviennent utiles. Changer de langue recharge la page (lien `<a>` : deux layouts `<html>` distincts). `/en` est en `noindex` et hors sitemap jusqu'au lot 8 ; une adresse `/en/*` inconnue affiche la 404 française globale (une 404 dynamique sous `/en` sortait sans HTML côté serveur avec Next 16.1.6). Coût connu : la 404 globale (`app/not-found.tsx`, document complet avec en-tête et pied de page) est sérialisée dans la charge RSC de chaque page, environ 4 Ko non compressés de plus qu'en V1 (moins de 1 Ko après compression, le pied de page se répète déjà dans la page).

- [x] **V2 — tokens de design (2026-11-01)** : palette V1 épurée du prototype dans `app/globals.css` : crème, encre, orange (fonds de bouton, texte encre dessus) et `--orange-ink` pour le texte orange sur fond clair, quatre tons pastille / fond / texte (ambre, rose, bleu, vert), `--scrim`, rayons `--r-*`, largeurs `--w-page` / `--w-prose`, pas d'ombres. Utilitaires Tailwind mappés dans `@theme inline` (`bg-cream`, `text-ink`, `rounded-card`, `max-w-page`…). Les variables V1 deviennent des alias des tokens V2 quand la valeur est identique ; celles sans équivalent V2 sont marquées « V1 seule ». Les composants V2 portent la classe `v2` : les règles V1 globales (titres, prose MDX) les ignorent grâce à `:where(:not(.v2, .v2 *))`, sans changer la spécificité côté V1.

- [x] **V2 — pas de double travail (2026-11-01)** : aucune modification du site en ligne (branche de prod, Vercel) avant la bascule. Les corrections (marques affiliées, Petty Well retiré, Dogfy et Fidelis ajoutés) se font uniquement sur `v2` ; le nom de domaine passe sur la V2 une fois terminée. La tâche des 2 articles/jour doit écrire dans la V2 (minuterie sur le serveur, passation étape 4).

- [x] **V2 — hébergement cible (2026-11-01, remplace la décision « Vercel + Neon » du même jour pour la prod)** : VPS one.com Cloud Server M (4 vCPU, 8 Go, Ubuntu 26.04). Structure calquée sur l'infra MentionBox : Caddy + systemd + PostgreSQL installé directement + cron. Pas de Coolify (installé puis retiré : l'utilisateur ne le voulait pas). Déploiement par GitHub Action SSH → `deploy/deploy.sh` (build dans `releases/<sha>`, bascule de lien, retour arrière `rollback.sh`). Vercel garde les previews de la branche `v2` jusqu'à la bascule. Neon abandonné : la base sera le Postgres du VPS. Mise à jour du même jour : le déploiement par GitHub Action est abandonné au profit du mode de travail « serveur source » (voir « V2 — mode de travail »).

- [x] **V2 — sortie des services tiers hérités de Vercel (2026-11-02)** : Plausible, Formspree et l'API d'indexation Google sont abandonnés (réinstallables plus tard). Les messages du formulaire de contact vont dans `analytics.contact_messages` (route `/api/contact`, validation serveur, limite de débit en mémoire, champ piège) et se lisent dans la section « Messages » du tableau de bord ; sans base, la route répond 503. Les inscriptions (e-mail seul) vont dans Brevo (`lib/server/brevo.ts`), 503 si Brevo n'est pas configuré. Le compteur « bilans réalisés » du sticky CTA lit `analytics.events` (`Tool Result`, `tool = bien-nourri`) via `/api/bien-nourri-count`, sans cache. Le script Plausible, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `PLAUSIBLE_API_KEY` et `FORMSPREE_ID` disparaissent ; `plausible.io` sort de la CSP. Les routes `/api/indexing` et `/api/search-console` restent mais répondent 501 sans leurs variables. Raison : un seul serveur, une seule base, aucun compte tiers à garder pour quitter Vercel.

- [x] **V2 lot 4 — comptes (2026-11-02, branche `feat/accounts`)** : Better Auth 1.7 + Drizzle 0.45 sur le Postgres du VPS (driver `pg` existant), schéma `app` à part de `analytics`, migrations drizzle-kit dans `db/migrations/` (table de suivi `app.__drizzle_migrations`). E-mail + mot de passe uniquement, haché (scrypt) dans `app.account` ; adresse à confirmer avant la première connexion ; e-mails de vérification et de mot de passe oublié via l'API transactionnelle Brevo. Limite de tentatives stockée en base (5 connexions/min, 3 inscriptions/min, 3 demandes de mot de passe/5 min par IP). Pour garder les pages publiques statiques, l'en-tête et `/outils/ration` ne lisent pas la session : un témoin `tg_compte=1` (cookie lisible, sans secret) posé à la connexion et retiré à la déconnexion indique qu'un compte est ouvert ; `/outils/ration` n'appelle `/api/compte/ration` que si ce témoin est présent et que l'URL ne porte aucun paramètre (le pré-remplissage par URL garde la priorité). L'âge du chien est stocké comme date de naissance (estimée quand le maître donne un âge, colonne `birth_date_estimated`), la race comme slug de `data/breeds.ts`, l'activité avec les valeurs de `lib/calculators.ts`.

- [x] **V2 lot 4 — RGPD des comptes (2026-11-02)** : suppression confirmée par le mot de passe (plus sûr que retaper l'e-mail, affiché sur la page), immédiate et sans période de grâce ; limite de 5 essais par compte et par 5 minutes en mémoire (la limite de Better Auth ne couvre pas les appels `auth.api` des actions serveur). Export en GET authentifié, JSON avec les sessions (IP, navigateur) puisqu'elles sont des données personnelles. Comptes non confirmés supprimés après 30 jours par `scripts/purge-unverified.mjs`, sans minuterie tant que le propriétaire n'en a pas décidé. Pas de boîte de réception sur le domaine : expéditeur `bonjour@toutou-gourmet.com`, demandes RGPD et corrections de prénom ou d'adresse par le formulaire de contact (la mention `contact@toutou-gourmet.com` de la politique de confidentialité est remplacée).

## À valider

- [ ] DM_Sans : 3 weights chargés (400, 500, 600) — CDC impose max 2 — supprimer 500 ou 600 ?
- [ ] CI/CD : créer .github/workflows/ci.yml ?
- [ ] Scripts package.json : ajouter type-check, test, audit ?
- [ ] vercel.json : créer avec région et config silent ?
- [ ] .env.example : créer ?
- [ ] Vitest : installer infrastructure de test ?

## Abandonnées

- next-themes → non installé, dark mode reporté en V2
- next-intl → non retenu pour la V2 : groupes de routes `(fr)` / `(en)` à la place (voir « V2 — structure multilingue »)
- `app/[locale]/` → non utilisé : le français reste à la racine sans préfixe
- **Petty Well** → partenariat retiré le 2026-05-25 au profit d'Ultra Premium Direct (commits a6eb6cf + b4de2fc). Slug `/chien/marque/petty-well` redirigé en 308 vers `/chien/marque/ultra-premium-direct` via `next.config.ts`.

## Exceptions documentées

- **2025 → 2026-11-02 — CSP unsafe-eval** : retiré par l'audit de sécurité (branche `sec/audit`), remplacé par `'wasm-unsafe-eval'` pour le lecteur zxing du scanner. Testé sans violation (GA4, scanner, compte, outils). AdSense est abandonné, donc la raison « scripts publicitaires » ne tient plus.
- **2026-11 — couleurs en dur dans les e-mails de compte** (`lib/server/auth-emails.ts`) : les messageries ignorent les variables CSS. Exception limitée au HTML des e-mails.
- **2025 — DM_Sans 3 weights** : chargé avec 400, 500, 600 au lieu du max 2 du CDC. Décision de design (500 utilisé pour UI intermédiaire). DÉCISION À VALIDER pour réduire à 2.


## 2026-11-02 — AdSense retiré, GA4 gardé en mode sans cookie
Décision du propriétaire : on garde Google Analytics 4, on abandonne AdSense. Sans bannière de consentement, GA4 tourne avec le Consent Mode « refusé » par défaut (aucun cookie déposé, mesure modélisée côté Google). CSP réduite à googletagmanager et google-analytics, frame-src 'none'. Une bannière de consentement (CNIL) permettrait de mesurer pleinement les visiteurs qui acceptent : à proposer au propriétaire avant toute mise en place (changement visuel).

## 2026-11-02 — Offres partenaires en cours (confirmées par le propriétaire)
Dog Chef −30 % sur la box d'essai + livraison gratuite ; Dogfy Diet −50 % sur la box d'essai de 14 jours ; Elmut −40 % sur la première commande ; Franklin Pet Food −30 % en abonnement. Maxi Zoo partenaire (liens tidd.ly). Fidelis : bocaux en rupture, ne pas mettre en avant. Petty Well n'est plus partenaire. Toute autre remise affichée est une erreur.
## 2026-11-02 — Scanner d'étiquette : l'IA lit, notre barème note
- La lecture de l'étiquette passe par une interface indépendante du fournisseur (`lib/scanner/extract.ts`, `SCANNER_PROVIDER`, schéma commun `ExtractedLabel` avec une confiance par champ et la liste des passages illisibles). Seul Gemini est branché ; un fournisseur Anthropic s'ajoute dans un fichier `lib/scanner/providers/anthropic.ts` (dépendance non ajoutée).
- Modèle par défaut `gemini-3.1-flash-lite` : `gemini-2.5-flash-lite`, moins cher, refuse les nouveaux comptes (404 le 2026-11-02). Coût mesuré : 1 300 à 2 400 jetons en entrée et ~500 en sortie, soit environ 0,0015 $ par analyse.
- La note vient uniquement de `lib/scanner/score.ts`, barème publié sur `/scanner` et justifié dans `docs/v2/scanner-score.md`. Humidité non déclarée sur un aliment sec : 10 % retenus, hypothèse affichée.
- Quota : il compte les appels au fournisseur. Un produit resservi depuis le cache (code-barres tapé ou lu, ou EAN lu déjà connu) ne compte pas ; une lecture en échec est rendue.
- Aucune photo stockée. Fiches `/croquettes/*` en `noindex` et hors sitemap tant que `reviewed = false` (relecture manuelle en base pour l'instant).

## 2026-11-02 — Scanner v2 : code-barres d'abord, Open Pet Food Facts, fiches de partage
- Parcours : code-barres (caméra, chiffres ou photo de la galerie) → cache → Open Pet Food Facts → photos guidées. Les deux premiers niveaux sont sans compte, sans IA et non décomptés ; seule l'analyse par photos demande un compte.
- Open Pet Food Facts : notre barème note la fiche si ingrédients et constituants sont exploitables et plausibles (`lib/scanner/opff.ts`), enregistrée avec `source = 'openpetfoodfacts'` et la mention ODbL partout où elle s'affiche. Couverture mesurée : 12 % des croquettes chien vendues en France présentes dans la base.
- Lecture du code-barres : API `BarcodeDetector` quand elle lit l'EAN, sinon polyfill `barcode-detector` (zxing-wasm) chargé à la demande. Le `.wasm` (947 Ko, 411 Ko compressé) est servi depuis `public/vendor/zxing` (pas de CDN, CSP inchangée) ; version figée à `barcode-detector@3.2.3`. `/scanner` est la seule page qui autorise la caméra (`Permissions-Policy: camera=(self)`).
- QR code des images de partage : `qrcode-generator` (sans dépendance) plutôt que `qrcode` (tire `yargs` et `pngjs`).
- Mauvaises photos : refus non décomptés (pas une étiquette, floue, chat, friandise). Une lecture marquée floue avec la liste ou 3 chiffres douteux est refusée : au test réel, Gemini a « lu » une photo illisible en marquant tout douteux. Partie manquante : session signée de 30 min, la photo manquante n'est pas décomptée.
- Corrections : recalcul de la note dans le navigateur, envoi comme signalement (`scan_report`) ; la fiche publique ne change qu'après relecture.

## 2026-11-02 — Pas de sauvegarde hors du serveur (décision du propriétaire)
La base est sauvegardée chaque nuit sur le VPS (`/srv/toutou/backups`, 7 jours gardés), sans copie externe. Risque accepté : une panne totale ou une perte du VPS emporterait aussi les sauvegardes (comptes, analyses du scanner, statistiques). Le contenu du site (articles, code) reste sur GitHub. À reconsidérer si le nombre de comptes grandit.
## 2026-11-02 — Scanner : référencement et relecture des fiches
- Seules les fiches relues (`reviewed = true`) et notées entrent dans le classement `/croquettes`, les pages marque `/croquettes/marque/[slug]`, les « meilleures notes » de `/scanner` et `/sitemaps/croquettes.xml` (ancienne adresse `/croquettes/sitemap.xml` conservée). Seuils d'indexation (`lib/scanner/seo.ts`) : classement à partir de 5 fiches relues, page marque à partir de 2, bloc de `/scanner` affiché à partir de 3. Pages filtrées du classement en noindex, canonique vers `/croquettes`. `/croquettes` n'apparaît que dans le sitemap des croquettes, quand il est indexable.
- JSON-LD `Product` + `Review` (auteur : l'organisation, note sur 100) seulement sur une fiche relue ; jamais d'`aggregateRating` (aucun avis d'utilisateurs).
- Sous 55/100, la fiche propose deux marques partenaires qui vendent des croquettes (hors rupture, hors marque de la fiche), triées par la note « qualité des ingrédients » de `data/brands.ts`, lien `rel="sponsored noopener"` déclaré.
- Relecture dans le tableau de bord : la correction repasse par `parseExtractedLabel` et la note est recalculée par le barème ; l'adresse de la fiche ne change pas. Chaque action serveur revérifie l'authentification HTTP Basic (le proxy ne protège pas un point d'entrée d'action). Un signalement « traité » est daté (`scan_report.handled_at`, migration 0003), pas supprimé.
- Encart du milieu d'article : le scanner remplace Dog Chef sur les articles d'étiquette, de glucides, d'additifs, de croquettes sans céréales et les « meilleures croquettes » ; il apparaît aussi sur les avis de marques de croquettes non partenaires, qui n'avaient pas d'encart.

## 2026-11-02 — Offres partenaires en cours (confirmées par le propriétaire)
Dog Chef −30 % sur la box d'essai + livraison gratuite ; Dogfy Diet −50 % sur la box d'essai de 14 jours ; Elmut −40 % sur la première commande ; Franklin Pet Food −30 % en abonnement. Maxi Zoo partenaire (liens tidd.ly). Fidelis : bocaux en rupture, ne pas mettre en avant. Petty Well n'est plus partenaire. Toute autre remise affichée est une erreur.
## 2026-11-02 — Premium gratuit pendant le lancement (branche `feat/premium`)
- Formule stockée dans `app.membership` (une ligne par compte au plus, pas de ligne = gratuit, `source = 'launch-free'`). Aucun moyen de paiement enregistré : rien ne peut être prélevé ; si Premium devient payant, on prévient avant.
- Activation par le titulaire depuis `/compte`, à deux conditions vérifiées côté serveur : adresse confirmée et au moins un chien (les alertes et les offres partent de son profil).
- Premium : 10 analyses par photo par mois (décision du propriétaire, 2026-11-02 ; prévu 50 au départ) (5 en gratuit, `PREMIUM_MONTHLY_SCANS`), alertes de poids, historique complet des scans (20 derniers en gratuit), alternative partenaire sous une croquette notée moins de 55 ouverte à tous les comptes (décision du 2026-11-02, pour l'affiliation). La courbe de poids, les offres du compte et le pré-remplissage des outils restent ouverts à tous les comptes.
- Alerte de poids : plus de 5 % d'écart entre les deux dernières pesées, à moins de 61 jours d'intervalle (`lib/weight-trend.ts`).
- Offres du compte : remises confirmées le 2026-11-02 seulement (table `CONFIRMED_DISCOUNTS` de `lib/account-offers.ts`, Ultra Premium Direct sans remise affichée même si `data/brands.ts` porte encore « −20 % ») ; raisons reprises de `data/brands.ts`. Fidelis (rupture) et Petty Well jamais proposés ; Dogfy écarté pour un chien qui prend du poids (menu bœuf riche, d'après sa fiche) et au-delà de 40 kg.
- Invitations à créer un compte : une seule par page, masquée quand le témoin `tg_compte` est présent (rendue côté navigateur, pages statiques). Après l'inscription, `?retour=` mène au formulaire du chien pré-rempli (race depuis une page race, poids depuis le quiz).


## 2026-11-02 — Ultra Premium Direct : −20 % confirmé
Offre confirmée par le propriétaire : −20 % sur la première commande en abonnement. Elle rejoint la liste des remises autorisées.

## 2026-11-02 — E-mails de la lettre (branche `feat/emails`)
- Bienvenue : une fois par adresse, trace dans l'attribut Brevo `WELCOME_SENT` (pas de table en base), posé avant l'envoi (au pire aucun e-mail, jamais deux). Pas de bienvenue en double opt-in.
- Désinscription : lien signé HMAC (`NEWSLETTER_SECRET`), retrait de la liste au clic sur « Me désinscrire » et non à l'ouverture du lien (les antivirus de messagerie ouvrent les liens). La campagne mensuelle utilise la balise Brevo `{{ unsubscribe }}`.
- Lettre mensuelle : premier mardi du mois, 18 h à Paris ; campagne créée la veille par `scripts/newsletter-monthly.ts` (minuterie non installée, aucun envoi à la liste sans validation du propriétaire). Offre en rotation parmi les 5 remises confirmées, Fidelis exclu.
- Couleurs écrites en dur dans les gabarits d'e-mails (`lib/emails/layout.ts`), comme `auth-emails.ts` : les messageries ignorent les variables CSS. Couverture en WebP (pas d'URL stable en JPEG) : Outlook de bureau ne l'affiche pas, le texte alternatif reste.

## 2026-11-03 — Envoi des e-mails reporté
Bienvenue automatique (`WELCOME_EMAIL_ENABLED`) et lettre mensuelle (`toutou-newsletter.timer`) prêtes mais non activées : le propriétaire démarrera quand la liste aura des abonnés. Aperçus et tests disponibles dans le tableau de bord, section « E-mails ».

## 2026-11-02 — Audit de sécurité (branche `sec/audit`)
Rapport : `docs/v2/securite-2026-11.md`. Décisions : aucune IP en base, ni pour les sessions (`ip_address` vidée) ni pour les compteurs de Better Auth (stockage `memory` au lieu de `database` ; remise à zéro à chaque redémarrage, acceptable pour des fenêtres de 1 à 5 min). Le tableau de bord revérifie l'authentification dans chaque page, route et action (Next 16.1.6 a des contournements connus du proxy). Optimiseur d'images en WebP seul. Next et sharp restent à monter dans une branche dédiée.

## 2026-11-02 — Next.js 16.4.4 et sharp 0.35.5 (branche `chore/next-16.4`)
Mise à jour approuvée par le propriétaire pour fermer les avis de sécurité restants de l'audit : 5 avis critiques sur `next` 16.1.6 (exécution de code via l'optimiseur d'images SVG/AVIF et `use cache`, contournements du proxy) et l'avis élevé sur `sharp` 0.34.5. `next`, `eslint-config-next` et `@next/mdx` passent en 16.4.4 (on reste en 16.x), `sharp` en 0.35.5 en dépendance directe ; Next 16.4.4 déclare lui-même `sharp ^0.35.5`, aucun `overrides` n'est nécessaire. L'`overrides` de `postcss` est gardé (Next 16.4.4 fige encore `postcss` 8.5.23). Seul changement de code : `experimental.turbopackUseSystemTlsCerts` retiré de `next.config.ts` (option supprimée en 16.2, elle ne servait qu'à next/font/google et les polices sont locales). L'optimiseur reste en WebP seul. Les vérifications d'authentification dans chaque page du tableau de bord restent en place, même si le proxy est corrigé.

## 2026-11-03 — Guide PDF et appel à l'action de fin d'article (branche `feat/guide`)
- Un seul appel à l'action principal en fin d'article (carte des conversions `docs/v2/cro-carte.md`) : aliments « oui » ou « modération » et recettes → l'offre du guide (`GuideOffer`, ex-`BonusFiche`) ; l'encart compte n'y est plus posé (`lib/article-signup.ts`). Urgences et aliments « danger » → rien dans le corps, un lien discret « Fiche frigo à imprimer » après la FAQ. Autres articles des rubriques aliments (guides d'alimentation quotidienne) : l'encart compte du sujet seul, plus d'encart lettre ni de fiche bonus. Encart du milieu inchangé.
- Le livre reprend le contenu existant sans rien générer : verdicts et notes du frontmatter (une note sans information, chocolat, remplacée par une phrase de son TL;DR), recettes copiées des articles (étapes mises à l'impératif en « tu »), aucune image payante. Le PDF et ses aperçus sont versionnés dans git (le déploiement ne les reconstruit pas).
- E-mail du guide : part même si la bienvenue est coupée et même en double opt-in (le lecteur a demandé ce fichier), à la place de la bienvenue, une fois par adresse (empreinte HMAC en base, jamais l'adresse), 3 par adresse réseau et par jour, 60 par heure et 300 par jour pour le site.
- `BREVO_DRY_RUN=1` : mode à blanc de l'inscription Brevo pour les tests, jamais en production.
## 2026-11-03 — Carte des conversions appliquée (branche `feat/cro-carte`)
- Type de page unique (`lib/page-type.ts`), déduit du chemin : encart du milieu, bandeau collant, événements du navigateur (`pageType` ajouté par `track`, sauf `Pageview`) et tableau de bord s'en servent.
- Encart du milieu : aucun sur urgences, aliment « danger », « mon chien a mangé… » et aliments « peut-il manger » (l'offre Dogfy du milieu est retirée) ; santé : outil poids (l'encart de fin demande déjà le compte) ; fiches races avec comparatif : aucun ; marques, avis, nutrition : inchangé (scanner ou Dog Chef).
- Bandeau noir collé en bas : seulement sur les pages nutrition, croquettes, marques et avis sans autre offre visible (carte `BrandCTA`, comparatif, encart du milieu partenaire). Fermeture mémorisée 7 jours (localStorage). `StickyCtaDogChef`, jamais affiché, est supprimé.
- Fiches races : comparatif `BreedBrandCompare` (maquette A, « Notre choix » en carte sur mobile) dans les 25 fiches qui avaient « Quelles marques pour un … ? ». Pastilles résumées du texte de chaque article : « Très adapté » sans réserve, « Adapté » avec condition ou mise en garde, « Correct » quand l'article écrit « correct » ou « à vérifier ». « Notre choix » : la première marque citée par l'article. Prix par jour seulement là où l'article le chiffrait (5 fiches).
- Tableau de bord : section « Conversions par type de page ». Un compte créé est rattaché par son emplacement d'origine ; bouton du haut et inscriptions directes restent non attribués.

## 2026-11-03 — Sitemaps par type de page (branche `feat/sitemaps`)
- next-sitemap n'est plus appelé (postbuild retiré) : il donnait la date du build à toutes les URL, ce qui rend `lastmod` inutile pour Google. Le paquet reste dans `package.json` (retrait = PR de dépendances dédiée).
- Index `/sitemap.xml` + un sitemap par type sous `/sitemaps/{type}.xml` (aliments, urgences, santé et nutrition, races, marques, recettes, pages principales, croquettes), route handlers revalidés toutes les heures. Classement dérivé de `lib/page-type.ts` : « nutrition-marques » coupé en deux (alimentation au quotidien avec la santé, marques et avis à part), hubs de rubrique avec les pages principales.
- `lastmod` réel : frontmatter des articles, dernier article pour un hub, mise à jour de l'analyse pour une fiche croquettes, `data/page-dates.ts` (tenu à la main) pour les autres pages. Pas de `priority` ni de `changefreq`.
- Même périmètre que l'ancien sitemap (401 URL au 2026-11-03), `robots.txt` par `app/robots.ts` avec une seule ligne `Sitemap:`. Détails : `docs/06-seo.md`, « Sitemaps ».

## 2026-11-03 — Copie hebdomadaire d'Open Pet Food Facts (branche `feat/opff-import`)
- Le propriétaire a validé une copie locale de la base Open Pet Food Facts, une fois par semaine (`scripts/opff-import.ts`, minuterie `toutou-opff-import.timer` dimanche 1 h 10, non installée). Source : l'export officiel `https://static.openpetfoodfacts.org/data/openpetfoodfacts-products.jsonl.gz` (19 Mo, refait chaque nuit). L'export CSV (3 Mo) est écarté : daté du 21 octobre au 3 novembre et sans les constituants des aliments pour animaux.
- L'export JSONL laisse `nutriments` vide depuis le nouveau format d'Open Food Facts : les valeurs sont lues dans `nutrition.aggregated_set.nutrients` et ramenées à l'ancien format (`flattenNutrition`, % gardés, g/kg divisés par 10, valeurs par portion ignorées). Si l'API change de la même façon, `lib/scanner/opff.ts` devra suivre.
- Licence ODbL : `app.opff_product` est une base dérivée (aliments pour chien seulement, champs réduits, code-barres normalisé, note de notre barème). Elle reste interne ; si elle était un jour redistribuée (téléchargement, API), elle devrait l'être sous ODbL. Les fiches produites (`/croquettes/[slug]`) sont un « produit » au sens de l'ODbL : la mention « Données : Open Pet Food Facts, licence ODbL » avec lien vers la base et la licence y figure (page, fiche A4, image de partage), comme pour un scan. Les images restent sur les serveurs d'Open Pet Food Facts (seule l'adresse est gardée, rien n'est affiché).
- Notation : mêmes règles qu'un scan par code-barres (`opffLabel` + `opffUnusableReason`, puis `classifyExtraction` et `scoreLabel`), pas de logique dupliquée. Les friandises sont gardées dans la table (`kind = 'treat'`) mais pas notées tant que le barème friandise n'est pas fusionné.
- Indexation : rien ne change par défaut (`OPFF_INDEX_POLICY=off`, seules les fiches relues sont indexées). Règle proposée, activable par `OPFF_INDEX_POLICY=complete` : fiche Open Pet Food Facts non relue avec marque, nom, composition (3 ingrédients) et 5 constituants sur 7. Les fiches importées jamais scannées (`scan_count = 0`) restent hors de « Fiches à relire » pour ne pas noyer les vrais scans ; elles y entrent dès leur premier scan.
- Scan par code-barres : fiche déjà notée → copie locale → API Open Pet Food Facts → API Open Food Facts (nouveau dernier recours, seulement si la fiche est un aliment pour animaux ; source `openfoodfacts`, mention « Données : Open Food Facts, licence ODbL »).

## 2026-11-03 — Intégration scanner : friandises importées, pâtées, fiches écartées (branche `feat/scanner-integration`)
- `feat/scanner-treats` et `feat/opff-import` réunies sur `feat/scanner-integration` (issue de `v2`). Une seule détection du type d'une fiche Open Pet Food Facts, pour le scan comme pour l'import : `opffImageType(catégories, nom)` (chat, friandise, aliment complet) ; `opffFoodKind` en dérive.
- L'import note les friandises avec le barème friandise (`analyseLabel`, `details.kind = 'treat'`), comme un scan. La règle d'indexation proposée (`OPFF_INDEX_POLICY=complete`, toujours `off`) reste la même pour les deux : 3 ingrédients et 5 constituants.
- Mot du produit dans les textes d'une fiche (`lib/scanner/food-noun.ts`) : « pâtée » si `typeAliment = 'humide'` ou humidité ≥ 60 %, « croquettes » si sec, « aliment » si le type est inconnu, « friandise » pour le barème friandise. Pour une fiche importée, `typeAliment` vient de l'humidité déclarée (≥ 60 % humide, ≤ 14 % sec), puis des catégories, puis du nom ; sans indice : « inconnu » (la note le traite comme un sec, comme avant). L'adresse `/croquettes/[slug]` ne change pas.
- Composition importée : le bloc « Additifs » et les constituants analytiques sont coupés de la liste d'ingrédients avant le découpage (`splitAdditivesBlock`, `lib/scanner/ingredient-text.ts`), même collés au dernier ingrédient ; vitamines et oligo-éléments listés à l'américaine passent aussi dans les additifs.
- Relecture des fiches importées : « Valider » = relue (indexable comme aujourd'hui), « Écarter » = nouvelle colonne `food_analysis.discarded` (migration `0006_scanner_discard`, à appliquer en production avant le déploiement) : fiche gardée pour le scanner, jamais publiée, hors « Fiches à relire », et le ré-import la met à jour sans effacer le drapeau. Une validation ultérieure l'efface. Colonne plutôt que `details` : `details` est réécrit à chaque recalcul du barème et à chaque ré-import.

## 2026-11-03 — Fiche de garde (branche `feat/fiche-garde`)

- Le gardien n'a pas de compte et rien n'est stocké sur lui. Le lien privé (jeton de 144 bits) expire le lendemain du retour (minuit, heure de Paris) ; supprimer la fiche le coupe aussitôt.
- La page du gardien vit dans son propre groupe de routes (`app/(garde)`) : sans GA ni `/api/e`, `referrer: no-referrer`, pour que le jeton de l'adresse ne parte ni dans la mesure ni dans un Referer.
- Sans compte, la saisie reste dans le navigateur (localStorage) jusqu'à la confirmation de l'inscription. Si le lien de confirmation est ouvert dans un autre navigateur, la saisie est perdue : le visiteur repart du profil de son chien.
- Le profil chien n'a ni croquettes ni allergies : la première fiche les apprend, les suivantes les reprennent (`lib/garde/prefill.ts`).

## 2026-11-03 — Classement des friandises à son adresse propre (branche `feat/scanner-seo`)
- Le classement des friandises quitte l'onglet `/croquettes?type=friandises` (noindex) pour `/croquettes/friandises`, indexable dès 5 fiches publiées, dans `/sitemaps/croquettes.xml`. Raison : la requête « meilleures friandises chien » est une intention distincte des croquettes, et les premiers résultats n'offrent aucun classement fondé sur la composition (comparatifs éditoriaux, fiches de boutiques). Sous `/croquettes/` plutôt qu'une nouvelle racine : les fiches friandise y vivent déjà (`/croquettes/{slug}`), même sitemap, même fil d'Ariane. L'ancienne adresse redirige (308) en gardant les filtres.
- Textes des classements neutres vis-à-vis d'`OPFF_INDEX_POLICY` : « fiche publiée » et règle affichée selon la politique en vigueur, plus « relue par la rédaction » quand ce n'est pas vrai.

## 2026-11-03 — Premium payant (Stripe)

- Prix : **5,99 € par mois sans engagement** ou **29,99 € par an**, TTC.
- Premium comprendra un **assistant (chat)** qui répond aux questions sur l'alimentation du chien : à développer (lot 6), mention claire qu'il s'agit d'une IA.
- Les comptes passés Premium gratuitement pendant le lancement **passent au payant** (prévenus par e-mail avant la fin de la gratuité).
- L'entreprise est **assujettie à la TVA belge** : siège en Belgique, Stripe Tax avec enregistrement Belgique ; ventes aux particuliers des autres pays de l'UE (France surtout) au taux belge jusqu'à 10 000 € par an de ventes transfrontalières, puis TVA du pays du client via le guichet OSS. Régime et code de taxe à confirmer avec le comptable.
- Plan technique : `docs/v2/stripe-plan.md`.
## 2026-11-03 — Remises partenaires : une seule table
- `data/partner-discounts.ts` (`CONFIRMED_DISCOUNTS`) est la seule source des remises affichées : fiches marque (`data/brands.ts` en dérive), offres du compte (`lib/account-offers.ts` la réexporte), boutons `BrandCTA` des articles (la remise du partenaire remplace celle écrite dans `offer`), outils, encarts du milieu et bandeaux collants. Franklin : « −30 % en abonnement » (ni « permanent », ni « première commande »).
- Les MDX gardent du texte écrit à la main, aligné sur la table et en typographie française (« −30 % », « 1re »).
- Carte des conversions appliquée : plus de bloc lettre seul (articles, accueil, `/blog`), plus de ligne e-mail sous un outil qui a sa carte compte, plus d'e-mail au résultat du quiz.
## 2026-11-03 — Pages « code promo » et suite de bienvenue (branche `feat/promo-welcome`)
- `/codes-promo` et `/codes-promo/{dog-chef,dogfy-diet,elmut,franklin,ultra-premium-direct}` : une offre par partenaire, tirée de `CONFIRMED_DISCOUNTS`. Seul Dog Chef a un code (WZU7090) ; les autres remises passent par le lien, aucun code inventé. Conditions, prix et livraison repris de `data/brands.ts` (`data/promo-codes.ts`). Date affichée : vérification du 2026-11-02. JSON-LD BreadcrumbList + FAQPage, pas d'`Offer`. Type de page `nutrition-marques` (sitemap « marques »), clic mesuré `Affiliate Click` avec `place: promo-page`. Fidelis et Maxi Zoo sans page.
- Suite de bienvenue J2 (ration), J5 (offre du mois, même rotation que la lettre), J10 (scanner) : `scripts/welcome-sequence.ts`, trace par étape dans `analytics.welcome_sends` (empreinte HMAC). Envoyée seulement avec `WELCOME_EMAIL_ENABLED=1` et aux contacts créés dans Brevo depuis `WELCOME_SEQUENCE_START` ; 300 envois par jour au plus ; une étape manquée part jusqu'à 3 jours en retard, jamais en arrière. Minuterie `toutou-welcome.timer` (10 h 17) non installée.

## 2026-11-04 : articles Toutou plus courts, plus vivants, moins chiffrés
Décision du propriétaire : les lecteurs veulent la réponse vite et se divertir. Priorité au langage courant et aux conseils pratiques (règle en tête de `docs/09-seo-geo-guide.md`, du skill boileau et des consignes de nuit). Exception : sécurité, urgence et maladie restent exactes et sérieuses. Effet à surveiller : moins de chiffres peut réduire les reprises par les moteurs d'IA, à regarder dans Search Console.
## 2026-11-04 — Suivi des e-mails et calendrier (branche `feat/email-tracking`)
- `analytics.email_log` garde empreinte HMAC, type, sujet, état et date de chaque e-mail individuel, jamais l'adresse. Résolution à l'affichage en calculant le HMAC des adresses connues. Écriture en arrière-plan depuis `lib/server/mailer.ts`, pour qu'elle ne retarde aucun envoi. Conservation 24 mois (`toutou-purge`, avec `guide_sends` et `welcome_sends`).
- La lettre mensuelle part en campagne Brevo : pas de ligne par adresse, la vue le dit.
- L'offre passe de J5 à J7 en gardant le code `j5` : les lignes écrites restent valables, sans réécriture ni double envoi.
- Trois rappels (`compte-j4`, `chien-j1`, `chien-j4`) coupés par défaut, `ACCOUNT_REMINDERS_ENABLED=1` après validation des textes par le propriétaire.
- L'inscription au compte n'a aucune case pour la lettre : un compte confirmé ne reçoit que les rappels de son compte, même s'il figure aussi sur la liste. Il garde la lettre mensuelle tant qu'il reste sur la liste Brevo.
- `analytics.email_optouts` note chaque clic sur « Se désinscrire » : un compte hors liste Brevo n'y serait sinon pas exclu. Empreinte gardée sans limite de durée. Une réinscription par formulaire rend la lettre, pas la suite ni les rappels.
- Pas de suite le premier mardi du mois, jour de la lettre : plafond d'un e-mail par jour.

Précision du propriétaire (2026-11-04) sur le ton des articles : informatif, intéressant, légèrement scientifique et divertissant, sans allure d'étude scientifique. Les références vont en fin d'article. Lot de nuit : 10 articles par nuit pour déplacer les références (`deploy/citations-prompt.md`), à retirer de `deploy/seo-rewrite.sh` quand il n'en reste plus.

## 2026-11-04 — Exclusion du propriétaire et barre collante d'une marque (branche `feat/stats-sticky-formules`)
- Exclusion par cookie signé et empreinte d'adresse plutôt qu'une liste d'IP : l'iPhone du propriétaire change d'adresse. Caddy masque les cookies dans ses journaux, l'ingestion ne peut lire que l'empreinte, que `/api/e` met à jour dès qu'il voit le cookie.
- Empreinte SHA-256 salée ligne par ligne, sel en base : aucune nouvelle variable pour le service d'ingestion. Elle ne protège pas d'une lecture de la base par force brute sur une IPv4, mais la table ne contient que les adresses du propriétaire, 12 h.
- Effet connu : une IPv4 partagée (4G, Wi-Fi d'hôtel) masque aussi les autres visiteurs de cette adresse pendant 12 h au plus. Le cookie reste réservé au propriétaire : la politique de confidentialité ne change pas pour les visiteurs.
- La barre d'une marque lève, à la demande du propriétaire, l'interdit « races » et « offre déjà sur la page » de la carte des conversions : elle s'efface dès que le bloc d'offre arrive, jamais deux demandes à l'écran. Urgences, aliments, santé et maladies restent exclus.
- Fiche race : la barre suit toujours la marque `pick`, même en rupture (décision du propriétaire, audit annulé) ; la ligne dit alors la rupture. Duels à deux marques nommées : pas de marque principale, barre à deux boutons inchangée.

## 2026-11-04 : Dog Chef devant Elmut
Décision du propriétaire : Dog Chef paie plus vite. Repas frais, Dog Chef d'abord, Elmut ensuite ; croquettes, Franklin d'abord. Appliqué au `pick` des fiches races (17 pages), au test, aux offres du compte, à l'ordre des marques et aux consignes de nuit. La rotation des offres reste. Point signalé : la page À propos affirme que les avis ne dépendent d'aucune relation commerciale.

## Fiche d'un compte et journal du scanner (2026-11-04)

- [x] L'URL de la fiche porte l'identifiant du compte, jamais l'e-mail (Caddy journalise les URL).
- [x] Fiches de garde dans le tableau de bord : chien, dates, lien actif ou non. `data` et `token` ne sont pas lus par la requête SQL. Le masquage ne se joue donc pas à l'affichage.
- [x] `analytics.scanner_events` : 90 jours. Suppression d'un compte ou d'une fiche : `ON DELETE SET NULL`, la ligne reste comme simple compteur, sans lien vers la personne.
- [x] Route ouverte `/api/scanner/code` : rien n'est écrit avant le contrôle de débit, ni pour un dépassement. Les dépassements sur cette route ne sont donc pas comptés.
- [ ] À trancher par le propriétaire : `signup_sources` est vidée à la confirmation. Afficher la source d'un compte confirmé, comme sur la maquette, demande de garder cette ligne et de le dire dans la politique de confidentialité.

2026-11-04, suite : rotation des offres (lettre et J7) limitée à Dog Chef et Franklin, Elmut seulement là où il est vraiment la solution. Page À propos, audit, site de Charlotte Devaux et exports Search Console et Bing : le propriétaire ne donne pas suite pour l'instant. App de contrôle du serveur : reportée.

2026-11-04 : réécriture du ton seulement de 1 h à 8 h à Paris (`toutou-tone.timer`), lots de 10 articles, décision du propriétaire.

2026-11-04, audit mobile, validé par le propriétaire : le guide n'est demandé qu'une fois par page, en plus du panneau. La ligne « Reçois ton résultat par e-mail » disparaît des outils, sa route reste. Bilan : Dog Chef à la place d'Elmut pour les signes de peau ou de digestion. Urgences et aliments « danger » : ni image, ni résumé IA, ni offre, la ligne auteur et date passe en bas pour garder le bouton d'appel au premier écran. L'image reste déclarée dans le JSON-LD `Article` de ces pages. Gabarit : « Géant » à la place de « Très grand ». `viewport-fit=cover` non posé : les zones sûres gauche et droite ne sont gérées nulle part.

## 2026-11-04 — Scanner : une page indexée, deux listes hors Google, contrôle IA des fiches (branche `feat/scanner-ux`)
- Décisions du propriétaire : `/scanner` seule page avec le bouton de scan et seule visible sur Google ; `/scanner/croquette` et `/scanner/friandise` en `noindex, follow`, hors sitemap. Les fiches restent en `noindex` tant qu'elles ne sont pas relues.
- Honnêteté : « Scanné il y a 2 h » seulement pour un vrai scan daté (`scan_history`, `analytics.scanner_events`), sinon « Analysée le 03/11 » avec `created_at`. Statistiques : vrais comptes de la liste « Dernières fiches ». Mention « analyse automatique » (« fiche relue » sur une fiche relue) et « selon la composition affichée » sous 55. « À éviter » devient « Moins bien notées ».
- Listes : classements réservés aux fiches relues ou contrôlées `ok`, non écartées, complètes (`meetsIndexRule` : 5 constituants pour un aliment complet, 1 ingrédient pour une friandise, comme son barème). 3 fiches par marque. Marques qu'Open Pet Food Facts signale en France d'abord (une fiche suffit pour la marque), les autres ensuite, sans exclure un pays inconnu ; l'affichage suit la note. « Moins bien notées » s'arrête à 55 : une fiche à 72 n'y serait pas juste, même quand la base est petite.
- Table `app.food_check` plutôt qu'une colonne : écrire dans `food_analysis` changerait `updated_at`, donc le `lastmod` du sitemap. `reviewed` n'est jamais écrit par le contrôle ; `publishedWhere`, `isPublished`, le sitemap et les classements `/croquettes` ne lisent pas cette table. `rejected` retire la fiche des listes publiques, la fiche reste en base et servie au scan.
- Un statut ne vaut que pour le contenu contrôlé (`content_hash = md5(extracted::text)`) : un ré-import qui change la fiche la remet à contrôler, un recalcul du barème non. Une fiche relue passe avant le contrôle (humain d'abord) et n'est pas envoyée au modèle.
- Réponse du modèle : JSON strict, sinon `doubt`. Un `ok` contredit par un critère ou posé sur un texte d'étiquette qui ressemble à une consigne devient `doubt`. Le modèle ne reçoit que le JSON de la fiche, sans photo, entre balises de données, et ne corrige rien.
- Plafond de 300 appels par passage, en dur. Le plafond quotidien du scanner (`SCANNER_DAILY_CAP`) n'est pas partagé : un passage ne doit pas bloquer les scans des visiteurs.
- Vrai scan : contrôle au passage suivant, pas à la création. La fiche apparaît tout de suite dans « Dernières fiches » avec « analyse automatique » ; la route par code-barres est ouverte sans compte, un appel payant y serait à la portée d'un robot (un EAN nouveau, un appel).


## 2026-11-04 : Sessions du tableau de bord sans suivi supplémentaire

Une session regroupe les actions d'une même empreinte du jour, sans pause de plus de 30 minutes. Le calcul se fait à la lecture, sans cookie ni nouvelle collecte : un visiteur qui revient un autre jour compte de nouveau, un redémarrage du site peut le compter deux fois, et la durée s'arrête à la dernière action, donc elle est sous-estimée. Le rebond ignore les fenêtres affichées sans geste du visiteur (`Guide Popup View`, `Account Invite View`).

## 2026-11-04 — Connexion du tableau de bord (branche `feat/dashboard-login`)
- Better Auth écarté pour l'administrateur : ses extensions `twoFactor` et `passkey` s'accrochent à `app.user`, donc aux comptes visiteurs, et l'identifiant du propriétaire vit dans le `.env`. Une seconde instance demanderait des tables `user`, `account` et `session` en double pour une seule personne.
- Bibliothèques ajoutées, versions figées : `@simplewebauthn/server` et `@simplewebauthn/browser` (vérification WebAuthn, CBOR et COSE à ne pas écrire soi-même), `otpauth` (RFC 6238). Le reste vient de `node:crypto` : HMAC, HKDF, AES-256-GCM. `qrcode-generator` était déjà là.
- Nouvelle variable `DASHBOARD_AUTH_SECRET`, plutôt que dériver de `DASHBOARD_PASSWORD` (changer le mot de passe perdrait le TOTP) ou de `BETTER_AUTH_SECRET` (changer celui des visiteurs perdrait l'accès du propriétaire).
- Limites et journal en base, pas en mémoire : Next peut charger le proxy et les routes dans des modules séparés, et un redémarrage ne doit pas remettre un attaquant à zéro. Chaque essai s'écrit d'abord comme un échec, sous `pg_advisory_xact_lock`.
- Un appareil déjà connu (cookie aléatoire haché en base) échappe aux limites globales : sinon, une attaque répartie fermerait la porte au propriétaire. Ce cookie n'ouvre rien : il ne dispense ni du mot de passe, ni du second facteur, ni de la limite par adresse.
- `SameSite=Strict` exigé, ce qui retire le cookie sur un lien venu de ntfy ou d'un e-mail. La page de connexion interroge `/connexion/api/etat` depuis le navigateur et renvoie vers la page voulue si la session existe.
- Base en panne une fois la connexion active : 503, jamais de retour à Basic, qui sauterait le second facteur. Le retour à Basic demande de retirer la variable sur le serveur.
- Ajouter ou retirer un facteur demande un second facteur passé il y a moins de 15 minutes. Le dernier facteur ne se retire pas : le mot de passe seul rouvrirait l'enrôlement.
- WebAuthn : défi et bibliothèque préparés à l'affichage de l'écran, pour que le toucher appelle Face ID sans attendre un `fetch` (Safari exige un geste récent). Vérification de l'utilisateur obligatoire.
- RP ID figé dans le code. `DASHBOARD_WEBAUTHN_RP_ID` n'accepte que `localhost`, pour les essais : une clé créée pour `localhost` ne sert à rien depuis Internet.
- Migration numérotée `0010`. La PR #88 porte une `0009_stripe_premium`, déjà prise par `0009_food_check` sur `v2`. Celle qui fusionne en second doit régénérer sa migration : `drizzle-kit migrate` n'applique que les migrations plus récentes que la dernière passée.


## 2026-11-04 : Connexion directe par Face ID

Décision du propriétaire : Face ID sans mot de passe sur son iPhone. Une clé d'accès avec vérification de l'utilisateur vaut deux preuves (l'appareil, le visage ou le code de l'iPhone) et résiste au hameçonnage. Le mot de passe reste en secours, toujours suivi d'un second facteur ; le TOTP et les codes de secours ne s'utilisent jamais sans lui. Les défis vivent dans `app.dashboard_challenge`, à usage unique, 5 minutes, 200 au plus : aucune session n'existe encore à ce stade, et une session d'attente aurait ouvert le code de secours sans mot de passe. Conséquence : qui connaît le code de l'iPhone, ou un autre appareil du même trousseau iCloud, peut ouvrir le tableau de bord.

## 2026-11-04 : Plafond de note et comparaison par catégorie

Décision du propriétaire : 90 ou plus est réservé aux étiquettes qui déclarent calcium et phosphore, et une note se compare dans sa catégorie. Les 23 fiches humides notées 90 ou plus n'indiquaient ni l'un ni l'autre, et leur médiane était de 96. Le chiffre de 61 annoncé alors pour les croquettes mêlait des friandises : c'était une erreur de comptage. Après recalcul, la médiane est de 89 pour les pâtées et de 78,5 pour les croquettes, et aucune fiche complète ne dépasse 89.

Le même jour, plafond retiré en version 1.6 : seule 1 fiche sur 101 déclare calcium et phosphore, il mettait donc tout le monde à égalité. Ces valeurs absentes valent 0 sur 5, ce qui retire environ 5 points partout et garde l'ordre. C'est un réglage d'affichage, pas un gain de précision.

## 2026-11-04 : Fiches Maxi Zoo publiées sans relecture

Choix du propriétaire, qui ne relira pas. Lecture sans IA de pages structurées, code-barres du fichier Awin, mention de la source sur chaque fiche. Une page sans chiffres clés, sans composition, sans note ou mêlant plusieurs recettes est écartée. Ces fiches entrent dans les classements sans contrôle IA, pour ne pas multiplier les appels payants.

## 2026-11-04 : Sous 55, proposer mieux au lieu de vendre le produit

Décision du propriétaire : aucun lien d'achat sur le produit mal noté, Dog Chef et Franklin proposés à la place, plus le mieux noté de la même catégorie chez Maxi Zoo (70 au moins et 15 points de mieux). Dog Chef et Franklin n'ont pas de note dans le scanner : la fiche le dit.

## 2026-11-05 : Pas d'e-mail « ration » à qui vient de l'outil ration

Décision du propriétaire, option A : une adresse dont la source Brevo est l'outil ration saute l'étape J2 et garde la suite. Seule la source d'inscription compte : les calculs ne sont pas reliés à une adresse.

## 2026-11-05 — Pages Avis + : à plat dans `avis-marques`
L'arborescence passe par le maillage (marque, gamme, duel), pas par de nouvelles adresses : `/chien/avis-marques/{slug}`. Décision du propriétaire : un article transactionnel à 7 h et un informatif à 20 h, thème différent chaque jour, avis de marque et avis de modèle reliés entre eux. Une page modèle lit sa recette et dit ce qui la distingue, jamais de page par taille de sac.

## 2026-11-05 — Cluster scanner : classements dans Google, fiches dehors
Fiches et pages marque du scanner toujours en noindex. Google reçoit des classements par type de chien, type de produit et maladie, reliés au scanner. Maladies : critère propre à chaque maladie, jamais la note générale, qui favorise les protéines. Partenaires notés avec le même barème.

## 2026-11-05 — Année automatique dans les titres
Avis, classements et comparatifs portent l'année dans le titre, ajoutée à la construction (`lib/title-year.ts`). `updatedAt` et le corps des articles ne bougent pas au 1er janvier : l'année du titre ne vaut pas mise à jour du contenu.

## 2026-11-05 — Page mère par partenaire
`/chien/marque/{slug}` porte l'avis sur la marque, les pages d'avis produit, duels et code promo y renvoient. Accord du propriétaire pour commencer par Dog Chef. Chaque partenaire suit le même modèle (`data/brand-hub.ts`), sources datées.

## 2026-11-05 — Quatre barèmes pour le scanner
Prochain gros chantier du propriétaire : croquettes, friandises, compléments et huiles auront chacun leur barème, l'IA et l'analyse reconnaissant le type. En attendant, compléments et huiles restent hors classements.

## 2026-11-05 — Décisions du propriétaire sur les barèmes
Classements séparés sec et humide. Fiches partenaires revérifiées et fiches des autres marques complétées avant tout classement fondé sur les nouveaux barèmes. Compléments et huiles : on scanne, l'IA analyse, une note et un message « attention, ce n'est pas un conseil de vétérinaire », rien de plus : ni affichage « Étiquette », ni études à part. Seuils oignon et ail et notes de référence : le propriétaire fait confiance, sans relecture ligne à ligne.

## 2026-11-05 — Dogfy Diet : une seule page
L'avis `avis-dogfy-diet-repas-frais-chien` avait les positions (5 554 impressions, position 10,4) et la page marque 4 impressions : celle-ci redirige vers l'avis, qui reprend son contenu (`BrandHubBlock`). Rappel de décembre 2024 retiré de la page Ultra Premium Direct, jugé daté par le propriétaire.

## 2026-11-05 — Barèmes du scanner : branche `feat/baremes`, interrupteur éteint
Les quatre barèmes vivent dans `lib/scanner/baremes/`, derrière `BAREMES_ACTIFS = false` (`config.ts`) : ancien barème et ancien prompt tant qu'il reste faux, l'ancien code n'est pas supprimé. Compléments et huiles affichent la note et « Attention, ce n'est pas un conseil de vétérinaire », sans détail, études ni tranche. Décision du propriétaire : les alertes de sécurité restent affichées (toxiques, oignon et ail, rappel sur le foie de morue, dépassement de la limite haute NRC d'EPA + DHA), sur les huiles comme sur les compléments. Avant d'activer : raccorder les classements (sec, humide, friandise, via `details.bareme.classement`), sortir compléments et huiles des listes publiques et des pages `/croquettes`, résultats de `resultats-ia.md` lus par le propriétaire.

## 2026-11-05 — Barèmes : rapport calcium/phosphore déclaré et garde-fou de lecture
On se base sur ce que dit la marque : sans les deux valeurs, le critère du barème aliments suit `rapportCaP` (6 sur 6 dans la plage, 0 hors plage), hors alertes chiot, et le plafond de 90 reste tant que les deux valeurs manquent, pour toutes les marques. Chiffres incohérents ou loin de la fiche du même code-barres : « Reprends une photo du tableau », pas de note (`controle-lecture.ts`), journalisé comme `blurry` pour garder la contrainte SQL de `scanner_events`. Composition absente : photo du dos demandée, pas de note. `BAREMES_ACTIFS` reste faux : bloquants dans `~/audits/baremes-2026-11-05/resultats-ia.md`.
## 2026-11-05 — Source des fiches
Décision du propriétaire : on se base sur ce que dit la marque (site ou fiche technique), avec la date du relevé, pour toutes les marques. Pas de recherche de source tierce. Les promesses s'écrivent « selon la marque ».

## 2026-11-05 — Barèmes : raccord derrière l'interrupteur
Classements, listes, fiche, PDF et images de partage suivent `details.bareme` quand `BAREMES_ACTIFS` est vrai : sec et humide séparés, compléments, huiles et aliments vétérinaires hors des listes. Interrupteur faux, rendu comparé à `origin/v2` sur une copie de la base : seule la phrase Elmut change. Avant d'activer : part des partenaires à trancher, méthode de `/scanner` à réécrire, écritures en base à accorder (`~/audits/baremes-2026-11-05/recalcul/comparatif.md`).
## 2026-11-05 — Partenaires dans les classements
Le propriétaire accepte que les partenaires restent nombreux en tête si le résultat tient après l'import des pâtées, barème publié et liens signalés. La formule n'est pas ajustée pour les faire reculer. L'activation attend qu'il voie le classement final.

## 2026-11-05 — Fiches produit ouvertes à Google
Le propriétaire revoit sa décision « aucune fiche indexée » : ces pages poussent au clic partenaire et il veut avancer sans attendre. Premier lot de 49 fiches, une par recette, listées dans `data/fiches-indexees.json`, sur des marques qui ont une page mère. Titre et H1 au nom exact du produit, adresse courte par type (`/croquettes/…`, `/patees/…`), texte calculé depuis la composition, Product et Review avec notre note. La page mère vise « avis {marque} ». Les autres fiches restent en noindex. Mise en ligne directe sur sa demande, sans maquette et avant les barèmes : les notes changeront à l'activation. Mesure : positions et clics dans la Search Console, recul éventuel des articles.

Précision du propriétaire le même jour : titre et H1 des fiches indexées portent « Avis » et l'année (« Avis Royal Canin Medium Puppy 2026 »). L'année est calculée à l'affichage et passe seule à 2027. Ces fiches gardent le nom complet du produit : elles ne visent pas « avis {marque} » seul, réservé à la page mère.
## 2026-11-05 — Barèmes : script d'activation
`scripts/activer-baremes.ts` écrit corrections et recalcul en une seule transaction, le jour de l'activation seulement : essai par défaut, refus sans sauvegarde de moins de 36 h, refus d'écrire avec l'interrupteur éteint. Avant de le lancer : protéger les corrections des imports OPFF et Maxi Zoo, qui réécrivent les fiches non relues, et décider du sort des fiches dont le contrôle IA devient caduc.

## 2026-11-05 — Barèmes activés
Le propriétaire demande l'activation sans voir d'abord le classement final, après avertissement sur le nombre de notes qui changent. Les fiches complétées perdent leur statut de contrôle IA jusqu'au prochain contrôle, comme recommandé. Sauvegarde prise juste avant.

## 2026-11-06 — Fiches indexées pilotées depuis le tableau de bord
Demande du propriétaire : voir toutes les fiches, filtrer par marque, type et état, et ouvrir ou retirer une fiche sans mise en ligne. La liste quitte `data/fiches-indexees.json` pour la table `app.fiche_index`. Compléments, huiles, fiches sans note et aliments vétérinaires ne peuvent pas être ouverts depuis cet écran pour l'instant.

## 2026-11-06 — Fiabilité et « Vérifier pour mon chien »
Le propriétaire valide : la fiabilité de la note s'affiche (données complètes, partielles, limitées) et un bouton sur les fiches compare le produit au profil du chien. La note générale reste publique ; seule la réponse pour le chien demande un compte. Réponse en trois états avec ses raisons, sans note de compatibilité ni diagnostic. Pas de V2 du barème pour l'instant.

## 2026-11-06 — IndexNow
Demande du propriétaire. Toutes les heures, `scripts/indexnow.mjs` compare le plan du site au dernier envoi et signale les changements à api.indexnow.org. La clé est publique par conception (`public/<clé>.txt`), donc versionnée. Google n'utilise pas IndexNow.

## 2026-11-06 — aocr.org
Le propriétaire demande de bloquer ce référent s'il abuse. Seuil : 100 pages vues par heure (3 à 8 aujourd'hui). `deploy/referer-guard.sh` contrôle toutes les 15 minutes, bloque par Caddy et prévient par ntfy. Blocage levé en vidant `/etc/caddy/blocages.caddy`.

Précision du 2026-11-06 : aocr.org est un faux référent. Il sort des statistiques (`app/api/e`), et le seuil de blocage compte désormais les requêtes dans les journaux de Caddy : 4 000 par heure, soit environ 100 visites.

## 2026-11-06 — Compte ouvert dès l'inscription
Décision du propriétaire : la confirmation d'e-mail ne bloque plus l'accès. Avant confirmation, pas d'e-mails de suivi, pas de Premium, pas d'analyse par photo. Un rappel unique part 24 heures après l'inscription (`scripts/rappel-confirmation.ts`), et la suppression à 30 jours reste faite par `scripts/purge-unverified.mjs`.

## 2026-11-07 — Encadré partenaire, résumé du matin, fiches Premiere et Real Nature
Un seul encadré sombre par article, les autres liens en bandeau (`unSeulEncadre`, lib/mdx.ts). Résumé envoyé chaque matin par ntfy à 7 h 41, même sans incident. Les 10 meilleures recettes de Premiere et de Real Nature sont ouvertes à Google (`scripts/indexer-meilleures.ts`).

## 2026-11-07 — Assistant IA
Décision du propriétaire : de vraies réponses, tirées des articles du site quand c'est possible, sinon de l'IA avec la mention en petit italique « Attention, les IA peuvent faire des erreurs ». Les urgences affichent d'abord les centres antipoison. Sans compte, 12 questions par heure et par adresse, 300 appels par jour au total (`ASSISTANT_DAILY_CAP`). Questions gardées 90 jours sans donnée personnelle, pour choisir les articles. Modèle Gemini du scanner.

## 2026-11-07 — Milo, l'assistant (révision)
Demande du propriétaire : l'assistant s'appelle Milo (le Shiba des e-mails, avatar tiré de la photo Shiba du site). Il pose d'abord les questions de contexte (race, poids, quantité, symptômes) et ne recommande le vétérinaire ou l'antipoison que si c'est grave : l'encadré antipoison n'apparaît que si Milo classe la situation « urgence ». Compte obligatoire pour la réponse : la question s'écrit sans compte, elle est gardée dans le navigateur et part au retour de l'inscription. Profil des chiens du compte transmis à Milo. Conseils d'achat : liens partenaires seulement (Maxi Zoo pour les mieux notés de nos classements, Dog Chef, Franklin), notes inchangées. Petite fenêtre « Demande à Milo » sur toutes les pages françaises, masquée quand le bandeau partenaire ou le panneau du guide est affiché. Limite : 5 questions par compte et par jour pour le moment (table analytics.assistant_quota, `ASSISTANT_PER_USER`), 300 appels par jour au total. Quand le contexte manque, les questions de Milo sont écrites par le serveur, sans appel à l'IA ni décompte. Pour un conseil d'achat, Milo ne reçoit pas les extraits d'articles (ils citent d'autres marques).
Garde-fous ajoutés le même jour : maladie, médicament, gestation, fin de vie → renvoi fixe vers le vétérinaire (articles du site en lien) ; signes d'urgence → appel immédiat et centres antipoison ; sans appel à l'IA ni décompte (`lib/assistant/sensible.ts`). Anti-robots : navigateurs robots refusés, champ piège, envoi refusé moins de 1,5 s après l'ouverture, 15 questions par 10 minutes et 40 par jour par adresse IP. Conversations (question et réponse) gardées 90 jours sans compte pour le suivi dans le tableau de bord (`/tableau-de-bord/assistant`) et le réglage de Milo. Coût estimé : 0,001 $ par appel.
Conditions générales d'utilisation (même jour, demande du propriétaire) : page `/conditions-generales` (texte dans `data/conditions.ts`, `CGU_VERSION`), case à cocher avant le premier message à Milo, acceptation enregistrée par compte (analytics.assistant_cgu, version et date, effacée avec le compte). Pas de CGV tant que rien n'est vendu sur le site : à écrire avec l'offre Premium. Texte à faire relire par un juriste ; les mentions légales ont encore « SIRET : [À compléter] » et une adresse incomplète.
Éditeur précisé le 2026-11-07 : Toutou Gourmet, titulaire Mathias Cetani, Lindestraat 94, 1785 Merchtem, Belgique, BCE/TVA BE 0683.927.006, e-mail bonjour@toutou-gourmet.com (remplace contact@). CGU en droit belge, protections du pays de résidence du consommateur gardées ; réclamations RGPD : APD belge ou CNIL.

## 2026-11-07 — Plan CRO (accord du propriétaire)
Chiffres du 2 au 7 novembre : ~1 250 pages vues, 17 clics partenaires, bouton d'en-tête 2 clics pour 881 vues, panneau du guide 3,7 %. Revenus de novembre : 1 client Dog Chef + 1 Franklin = 60 €, soit ~30 € par client. Lancés : encadré de fin des pages d'urgence (fiche frigo du guide + Milo, rien à vendre), bouton d'en-tête « Mon chien » vers /mon-chien (à comparer sur deux semaines), lien « Voir les alternatives » sur tous les avis `avis-*` de marques non partenaires et bloc `<MeilleuresAlternatives>` (mieux notées chez Maxi Zoo) sur l'avis Orlando. À suivre : questions de Milo vers les articles, lettre de la semaine, Search Console dans le tableau de bord.

Valeur d'un client partenaire (propriétaire, 2026-11-07) : Dog Chef 50 €, Franklin 10 €. À rôle égal, Dog Chef passe devant dans les encadrés et les rotations d'offres ; les notes ne changent pas.
Mise en œuvre le même jour (accord « Ok ») : Dog Chef garde le grand encadré quand un article a les deux (`unSeulEncadre`), lettre mensuelle Dog Chef deux mois sur trois (décembre et janvier Dog Chef), e-mail J7 de la suite de bienvenue toujours Dog Chef (fin de la règle « ne répète pas la lettre »), section « Repas frais » du plan éditorial traitée à 7 h quand `J % 8 = 6`, revenus estimés dans l'onglet Conversions (`data/partner-values.ts`, taux observés en novembre à recaler).

## 2026-11-07 — Search Console branchée
Compte de service `toutou-dashboard@toutou-gourmet-514015.iam.gserviceaccount.com` (projet Google Cloud du propriétaire), clé déposée par le propriétaire puis rangée dans `/srv/toutou/shared/gsc-key.json` (toutou, 600), copie effacée. Propriété `sc-domain:toutou-gourmet.com`. Jeton signé par `lib/server/search-console.ts` (portée lecture seule), sans dépendance. Vue `/tableau-de-bord/recherche` : 28 jours, presque en première page (position 8 à 20), bien placées mais peu cliquées, recherches et pages qui amènent des clics.

## 2026-11-07 — Faits vérifiés
Real Nature Country Selection Mediterran : « pulpe de raisin rouge (0,1 %) » confirmée sur la fiche Maxi Zoo du jour, article et lettre de décembre justes. Franklin : aucune page officielle ne parle de « vétérinaire nutritionniste » (la FAQ dit « recommandées par des vétérinaires ») ni de « digestibilité 85-90 % » ; 6 phrases corrigées, la note « 4,7/5 » du bandeau Franklin Light remplacée par « 95 % de protéines d'origine animale, selon Franklin ». Notes en étoiles sans source retirées des bandeaux de 7 avis (Purina, Hill's, Wolfsblut, UPD, Happy Dog, Royal Canin, Orijen) ; seule celle de Dog Chef, datée, reste. Acana : la FDA a annoncé fin décembre 2022, pas en 2023, la fin de ses mises à jour sur la DCM.

Milo et les offres (2026-11-07, conversation « Rafa ») : « changer la recette / de croquettes », « ration ménagère », « repas frais » comptent comme une demande d'achat ; produits gardés même quand Milo pose une question ; Dog Chef en tête pour les croquettes et les repas ; sans profil, Dog Chef et Franklin proposés à côté des questions. Sujets médicaux : toujours sans produit.

Milo plus commercial (propriétaire, 2026-11-07) : hors urgence et hors avis vétérinaire, Milo choisit le type de produit utile au contexte (champ `offre`) et les cartes partenaires s'affichent ; conseil d'achat avec le guide de transition joint dès qu'on change d'aliment.
Vérifications suite (2026-11-07) : Franklin « 70 % de viande » confirmé sur ses fiches (viande fraîche 34 à 38 %, le reste déshydraté) : « 70 % de viande fraîche » corrigé dans 12 articles. Boxer : sa cardiomyopathie typique est arythmogène, la forme dilatée parfois liée à la L-carnitine (corrigé). Labrador : glucosamine et chondroïtine présentées comme preuves mitigées, oméga-3 mieux établis, dose à voir avec le vétérinaire ; ligne Franklin « formule grande race, 85 à 90 % digéré » retirée. Piment : poivron 0 SHU, paprika doux 0 à 500 SHU environ, Espelette 1 500 à 4 000 SHU. Elmut contre Edgard & Cooper : budgets alignés sur nos relevés (Elmut 55-75 € sous 10 kg, 75-95 € à 15 kg ; Edgard 45-65 € à 15 kg).

Pages argent (2026-11-07) : /codes-promo/dog-chef inconnue de Google (indexation demandée par le propriétaire) ; lien « Code promo {marque} » sous chaque encadré partenaire avec remise ; lien de l'avis croquettes canard vers l'avis de marque Dog Chef ; article « Elmut ou Dog Chef » prioritaire à 7 h.

Contact (propriétaire, 2026-11-09) : chaque nouveau message envoie une notification ntfy et un e-mail au propriétaire (CONTACT_NOTIFY_EMAIL, sinon NEWSLETTER_TEST_EMAIL), réponse directe au visiteur (replyTo). Le message reste dans le tableau de bord, onglet Contenu.

Mini-calculateur des articles « peut-il manger » (propriétaire, 2026-11-09, page amandes) : avec un tableau par gabarit, il affiche seulement la portion du tableau, plus le plafond de 10 % des calories, qui contredisait les limites quand le risque n'est pas calorique.

Relecture de cohérence (propriétaire, 2026-11-09) : les tâches de nuit existantes ne touchent pas aux chiffres et laissaient passer les incohérences (avoine, amandes, pomme, poire). Nouvelle étape de nuit `deploy/coherence-prompt.md`, 6 articles par nuit, file `docs/coherence-queue.md` triée par affichages Google, corrections notées avant → après.

Relecture du 2026-11-09 : 368 articles relus en une journée, 972 corrections ; 183 points signalés sans correction faute de source (liste dans docs/coherence-queue.md, lignes « À vérifier »). aggregateRating retiré des 3 avis qui en gardaient (règle « jamais d'aggregateRating »). Chocolat : seuils recalculés (5 à 7 carrés pour le cœur à 5 kg, une trentaine pour 60 kg, carré de 5 g).

Points à sourcer (propriétaire, 2026-11-09) : les 183 chiffres « À vérifier » sont triés par importance (stérilisation, sécurité et doses, nutrition, santé, prix et marques) dans docs/points-a-sourcer.md ; traités par lots de 8 (deploy/sources-prompt.md) : source sérieuse, même valeur sur tout le site, sinon formulation adoucie sans chiffre.

Calculateur de ration (propriétaire, 2026-11-10) : stérilisé × 0,8 (avant × 0,85), aligné sur les articles (« retire 20 % »). Description du Beagle alignée sur son texte (accord du propriétaire).

Indexation quotidienne (propriétaire, 2026-11-10) : 10 fiches par jour ouvertes à Google par la tâche de nuit (scripts/indexer-quotidien.ts) : marque avec page mère, fiabilité haute, une par recette, mieux notées d'abord, 3 au plus par marque et par jour, jamais une fiche déjà connue (une fiche désactivée reste fermée). 290 candidates au 10 novembre. Noms : « boîtes de » et « humide pour chien » retirés.

Mélange de l'indexation quotidienne (propriétaire, 2026-11-10) : 6 bien notées + 4 mal notées (sous 55), qui proposent des alternatives partenaires ; adresses courtes tirées du nom nettoyé. Vue Recherche Google : champ de recherche par mot-clé ou adresse (paires requête × page).

## 2026-11-11 — DNS chez Cloudflare
Compte Vercel bloqué (« fair use », 18 projets du propriétaire) : plus aucune création d'enregistrement possible. Le propriétaire a déplacé le DNS vers Cloudflare (offre gratuite, robots d'IA non bloqués, robots.txt non géré par Cloudflare), Vercel reste registrar. Tous les enregistrements en « DNS only » : Caddy garde ses certificats Let's Encrypt, DKIM Brevo vérifiable. Vérifié via les résolveurs publics : site, redirection racine, tableau de bord, MX ImprovMX, SPF, DKIM, DMARC, code OpenAI.

Outil DNS (propriétaire, 2026-11-11) : clé Cloudflare limitée au DNS de toutou-gourmet.com dans /srv/toutou/shared/.env (CLOUDFLARE_API_TOKEN, déposée par deploy/cle-cloudflare.sh qui la teste). deploy/dns.sh (lister, ajouter, modifier, supprimer) : essai à blanc par défaut, --appliquer pour écrire, sauvegarde de la zone avant chaque changement (/srv/toutou/shared/dns-backups/), « DNS only » par défaut. Autorisation dans Claude Code : règle `Bash(deploy/dns.sh:*)`.

Nouvelles pages dans Google (propriétaire, 2026-11-11) : analytics.gsc_pages_daily (page × jour, 95 jours repris, puis 7 derniers jours réécrits chaque nuit par la tâche de nuit) ; tableau dans /tableau-de-bord/recherche : pages apparues dans les 45 derniers jours, 7 jours contre les 7 d'avant, 6 semaines d'affichages.

Questions longues (propriétaire, 2026-11-11) : 1 004 recherches de 8 mots ou plus en 3 mois (souvent des assistants d'IA), presque toutes envoyées vers « Meilleures pâtées ». Ajouts : classements /meilleures-patees/senior, /chiot, /petit-chien (reliés depuis la page des pâtées), file de nuit avec melon, chien stérilisé, crevettes, jambon, tableau « Questions longues » dans la vue Recherche Google, et liste des questions longues donnée aux articles de 20 h (scripts/gsc-longues.ts).

## 2026-11-12 — Notifications ntfy en IPv4

ntfy.sh limite les messages anonymes à 250 par jour et par bloc IPv6 /64. Le bloc du VPS est partagé avec
d'autres clients de l'hébergeur : le quota était épuisé par d'autres, et le résumé du matin et les alertes
échouaient (429). Le serveur préfère désormais l'IPv4 (`/etc/gai.conf`, copie d'origine en
`/etc/gai.conf.avant-ipv4`), et les scripts shell appellent ntfy avec `curl -4`.

Prix Maxi Zoo (propriétaire, 2026-11-12) : prix, prix au kilo (€/kg seulement) et ancien prix en promotion lus dans le fichier Awin à chaque import (app.food_price, historique quotidien app.food_price_history, migration 0018). Affichés sous les boutons « Voir chez Maxi Zoo » des fiches, des classements et des cartes de Milo, avec la date du relevé ; jamais dans le calcul de la note.

Page /promos-maxi-zoo (propriétaire, 2026-11-12) : promotions Maxi Zoo du jour croisées avec le scanner, notes 70/100 ou plus, plus forte remise d'abord, par croquettes, pâtées et friandises ; ouverte à Google à partir de 5 produits ; lien en pied de page.

Page des promos renommée /promo-croquettes-chien (propriétaire, 2026-11-12 : la recherche réelle est « promo croquettes chien ») ; /promos-maxi-zoo redirige.

Promo par marque (propriétaire, 2026-11-12) : « code promo + marque partenaire » → /codes-promo/{marque} (déjà en place) ; « promo croquettes + marque Maxi Zoo » → /promo-croquettes-chien/{marque}, pour les marques avec page mère et au moins 6 croquettes ou 6 pâtées avec un prix : promotions du jour puis prix au kilo (croquettes et pâtées séparées), jamais de faux code promo.

Anti-cannibalisation (propriétaire, 2026-11-12) : /codes-promo = codes des marques partenaires livrées à domicile, /promo-croquettes-chien = réductions Maxi Zoo ; chaque page renvoie à l'autre en tête avec ce rôle ; aucune page promo pour une marque partenaire (code). Titres inchangés.

Doublons de fiches (2026-11-12) : cleCanonique (sans « adulte », « nourriture humide pour chien », « et/avec », mots allemands traduits) ; l'ouverture quotidienne n'ouvre jamais deux fiches de même clé ; doublons déjà ouverts désactivés (la première ouverte reste) ; noms allemands traduits (Lamm → agneau…).

Filtre /choisir-croquettes (propriétaire, 2026-11-12) : type, âge, gabarit, besoin, sans céréales, budget au kilo, tri par note ou prix ; mêmes règles que les classements ; formulaire GET sans JavaScript ; page de base indexée, combinaisons filtrées en noindex avec canonical ; encadré « Affiner pour ton chien » sur les classements et lien en pied de page.


## 2026-11-15 — DNS de quel-robot-tondeuse.com chez Cloudflare
Le propriétaire a déplacé le DNS de quel-robot-tondeuse.com vers Cloudflare (Vercel reste registrar) et ajouté la zone à la clé du serveur. `deploy/dns.sh … --zone=quel-robot-tondeuse.com` gère cette zone (sauvegardes préfixées par la zone). Tout en « DNS only ». Restes Vercel retirés (joker `*` vers Vercel, `_domainconnect`). Domaine authentifié chez Brevo (DKIM, code, DMARC, SPF `include:spf.brevo.com`). Reste : renvoi de bonjour@quel-robot-tondeuse.com.

## 2026-11-17 — Robots qui cherchent des fichiers secrets

Demande du propriétaire. Caddy coupe la connexion (`abort`) sur les chemins de sondes (`.env`, `.git`, WordPress, PHP, `docker-compose`…) : snippet `(sondes)` en tête de `/etc/caddy/Caddyfile`, importé dans les 20 blocs de sites (sauvegarde `Caddyfile.avant-sondes-20261117`). Testé sur les 666 adresses des plans de site : aucun faux positif. fail2ban : jail `caddy-sondes` (`/etc/fail2ban/jail.d/caddy-sondes.local`, filtre `filter.d/caddy-sondes.conf`, journal de Caddy) bannit 7 jours après 2 sondes en 10 minutes ; Tailscale et le serveur exclus. Aucun fichier sensible n’était servi avant : tous répondaient 404.

## 2026-11-21 — Bilan des tests et suites
Bilan 7-21 novembre : bouton « Mon chien » 12 clics pour 2 345 vues (contre 2 pour 808), /mon-chien source de 4 comptes sur 7 ; encadré de fin d'urgence 1 inscription au guide ; Milo 0 compte ouvert. Relevé Search Console faux (ancres qui écrasaient la page) : corrigé, en réalité +22 % de clics. Décisions du propriétaire : première réponse de Milo offerte sans compte (témoin milo_essai, 3 par adresse et par jour, CGU cochées), puis compte ; fin des pages d'urgence : « Mon chien » et Milo à la place du guide ; taux de conversion des revenus recalés (Dog Chef 0,14, Franklin 0,17).

## 2026-11-21 — Safeguard, le gardien du serveur
Demande du propriétaire après l'agrandissement du VPS (15 Go, 8 cœurs) : une file d'attente et la certitude que tout tourne sans problème. Tout build et tout `npm ci` passent par `vps-build -- <commande>` : un seul à la fois sur tout le serveur, dans `build.slice` (freiné à 7 Go, coupé à 9 Go, premier tué si la mémoire manque ; 4 et 5 Go, essayés d’abord, faisaient échouer le build de Toutou), 1 h au plus, journal `/var/log/safeguard/builds.log`. Les tâches de fond (articles, réécritures, imports, relevés, agents du centre de contrôle) vivent dans `background.slice` ; `toutou-web`, les sites, Caddy et PostgreSQL ont une réserve de mémoire et sont tués en dernier. Un veilleur sans IA tourne chaque minute (mémoire > 85 % pendant 5 min, swap > 50 %, charge > 16 pendant 10 min, disque > 85 %, OOM, tâche en échec, build en attente > 30 min ou > 45 min) et prévient par le centre de contrôle, une fois par heure et par sujet au plus. Le centre de contrôle lance au plus 3 agents à la fois. L'agent Safeguard (6 h 10) lit les journaux, ajuste seul `/var/lib/safeguard/limits.env` dans des bornes fixes et propose tout le reste. Remplace les boucles « vérifier ps avant de construire » des agents, peu fiables. Détails : `deploy/README.md`, section Safeguard.

## 2026-11-21 — Tableau de bord SEO (maquette validée par le propriétaire)
Nouvelle architecture du tableau de bord : 7 écrans de pilotage (Aujourd'hui, Google, Exploration, Technique, Revenus, Direct, Contenu & notes) et des outils (Comptes, CRM, E-mails, Produits et scanner, Milo, Messages et relecture, Serveur, Sécurité). Barre iPhone à 5 onglets, sélecteur de site (Toutou, 10minlanguages, Quel Robot Tondeuse), barre de filtres commune dans l'adresse (`periode`, `comparer`, `pages`, `appareil`), export CSV de chaque tableau (`/tableau-de-bord/export/[id]`, mêmes calculs que l'écran), détail d'une page (`google/page?u=`) et d'une requête (`google/requete?q=`). Anciennes adresses (trafic, robots, recherche, visiteurs) redirigées ; l'ancien écran Contenu devient « Messages et relecture » (`/tableau-de-bord/relecture`).
- Modulaire pour 10min et QRT : tout ce qui est propre au site est dans `lib/seo-dash/config.ts` (+ `data/partner-values.ts`), données dans `lib/seo-dash/server/*`, vues dans `components/seo-dash/*`, une feuille `seo-dash.css` (préfixe `sd-`). Palette de séries validée par le script dataviz (orange, bleu, vert d'eau, violet) ; fond clair seulement, comme le reste du tableau de bord.
- Search Console stockée en base par jour et par appareil (`analytics.gsc_site_daily`, `gsc_page_daily`, `gsc_qp_daily`, ancres fusionnées), rattrapée depuis le 5 mars 2026. Comparaison sur un an : affichée seulement quand Google a des données un an plus tôt (mars 2027).
- « Les 5 actions du jour » : calcul fixe sans IA (`lib/seo-dash/actions.ts`), classées par clics par mois en jeu, deux au plus du même genre, « Fait » tait une action 30 jours (`analytics.seo_actions_done`).
- Googlebot vérifié par les plages d'adresses publiées par Google, pas par sa signature seule.
- Relevés de nuit `toutou-seo-collect.timer` (04:10 UTC, hors créneaux de 7 h et 20 h) : Search Console sur 10 jours, notes tirées de git, audit des 678 pages du plan du site sur le serveur local (titres, descriptions, liens internes, liens cassés ; le plan du site HTML ne compte pas pour les pages orphelines), inspection d'URL de Google (2 000 au plus, 4 à la fois, priorités : pages nouvelles ou modifiées, jamais inspectées, pages qui ramènent des clics, jamais vues par Googlebot).
- Ventes réelles : `toutou-revenue-sync.timer` (toutes les heures, compte administrator) recopie la table `commissions` du centre de contrôle dans `analytics.revenue_sales` ; le total du mois les prend quand il y en a, sinon l'estimation.
- Filtre anti-robots : pages vues « humaines » sans balise JS (même page, même appareil, à 2 minutes) et sans référent, sans Accept-Language, navigateur sans tête ou Chrome < 100 → `kind = 'scraper'` ; balises de robots qui exécutent le JavaScript (sans référent hors des marchés francophones, ou plus de 30 pages en une heure) → `Pageview (robot)`. Historique reclassé le 2026-11-21 : 38 174 pages vues sur 41 620 étaient des robots, 652 balises sur 4 063. L'ingestion tourne désormais en compte toutou depuis la version en ligne.
- Core Web Vitals : mesure maison avec les observateurs du navigateur (LCP, INP, CLS, mêmes définitions que la bibliothèque web-vitals, sans nouvelle dépendance : une dépendance demandait une PR dédiée), envoyée par la balise (`Web Vital`) ; CrUX branché mais « À connecter » tant que `CRUX_API_KEY` manque.

- **Fidelis : fin du programme d’affiliation (2026-11-28)** : Fidelis France arrête son programme le 30/11/2026. Marque marquée `ended` dans `data/brands.ts` (sortie de toutes les listes, offres, boutons et e-mails), page `/chien/marque/fidelis` redirigée vers l’avis, avis gardé comme contenu éditorial sans lien partenaire.

## 2026-12-02 — Hub « Actualités » pour Google Discover
- Décision du propriétaire : 1 à 3 actualités par jour dans `/actualites` (hors silos des guides, pages de tags en noindex), publiées à 11 h 30 et 16 h 30 (avant les pics de visites de 13 h et 17-20 h relevés dans `analytics.hits` sur 28 jours).
- Exception à la règle « jamais d'image en dur dans un frontmatter » : chaque actualité a SA propre image 16:9 (1200 × 675, `public/images/actualites/<slug>.webp`), générée dans la DA par `scripts/actu-image.mjs` (prompt système figé), 3 par jour au plus. Discover affiche l'image en grand : une couverture de catégorie partagée ne convient pas.
- Liens d'achat directs vers les partenaires dans les actualités (BrandCTA, remises de `data/partner-discounts.ts`), pour limiter la friction ; jamais sur un rappel sanitaire grave ni une urgence.
- `max-image-preview:large` déclaré sur tout le site (layout racine).

## 2026-12-12 : boutique séparée des classements
- Les pages `/meilleures-…` restent sobres et gardent l'intention « meilleures » ; la boutique (`/croquettes-chien`, compléments, accessoires) vise les recherches catalogue (« croquettes pour chiot »). Une requête, une page ; filtres sans adresse indexable.
- Accessoires Amazon sans note de composition : comparés sur des critères publiés, jamais présentés comme testés.
- Années jamais écrites en dur dans les titres de classements, « meilleur » et avis : calculées au rendu.

## 2026-12-20 : stratégie e-mail refaite
Un seul flux pour toute adresse consentie (guide, lettre, case du compte, bouton « Oui ») : 3 mois, un e-mail tous les 10 jours environ, conseil puis offre à tour de rôle, Dog Chef cité en premier quand c'est juste, Franklin et les autres partenaires ensuite, puis la lettre mensuelle. Comptes sans accord : un seul e-mail de service sans publicité, avec un bouton d'accord. Argument vétérinaire seulement attribué à la marque. Validé par le propriétaire en discussion le 20/12.
