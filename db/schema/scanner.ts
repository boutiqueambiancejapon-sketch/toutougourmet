import { sql } from 'drizzle-orm'
import { boolean, check, date, index, integer, jsonb, numeric, primaryKey, smallint, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import type { ExtractedLabel } from '@/lib/scanner/types'
import type { ScoreResult } from '@/lib/scanner/score'
import { app } from './app'
import { user } from './auth'

// @cdc lot 6 — scanner d'étiquette. food_analysis sert de cache (un EAN = une analyse, Gemini
// n'est pas rappelé) et alimente /croquettes/[slug]. Aucune photo n'est stockée, nulle part.
// scan_history relie un compte à ses analyses ; scan_usage compte les appels au fournisseur
// d'IA par mois (quota). Tout ce qui touche un compte part avec lui (ON DELETE CASCADE).

/**
 * photo : étiquette lue par l'IA · openpetfoodfacts : données de la base ouverte, sans IA ·
 * openfoodfacts : produit pour animaux rangé dans Open Food Facts (dernier recours du code-barres)
 */
export type AnalysisSource = 'photo' | 'openpetfoodfacts' | 'openfoodfacts' | 'maxizoo' | 'marque'

const ts = (name: string) => timestamp(name, { withTimezone: true })

export const foodAnalysis = app.table(
  'food_analysis',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ean: text('ean').unique(),
    slug: text('slug').notNull().unique(),
    brand: text('brand'),
    product: text('product'),
    extracted: jsonb('extracted').$type<ExtractedLabel>().notNull(),
    score: smallint('score'),
    details: jsonb('details').$type<ScoreResult>().notNull(),
    algorithmVersion: text('algorithm_version').notNull(),
    /** Fournisseur et modèle qui ont lu l'étiquette (ex. gemini:gemini-2.5-flash-lite) */
    model: text('model').notNull(),
    /** Provenance des données : photo lue par l'IA, fiche Open Pet Food Facts ou Open Food Facts (licence ODbL) */
    source: text('source').$type<AnalysisSource>().notNull().default('photo'),
    /** Image du produit fournie par le fichier Maxi Zoo (Awin), null sinon */
    imageUrl: text('image_url'),
    /** Lien affilié Awin vers la page exacte du produit chez Maxi Zoo, null sinon */
    buyUrl: text('buy_url'),
    scanCount: integer('scan_count').notNull().default(1),
    /** Relue par la rédaction : seule une fiche relue est indexée et listée dans le sitemap */
    reviewed: boolean('reviewed').notNull().default(false),
    /**
     * Écartée à la relecture (fiche importée d'Open Pet Food Facts surtout) : reste servie au
     * scanner, jamais indexée, et un ré-import ne la republie pas. Une validation l'efface.
     */
    discarded: boolean('discarded').notNull().default(false),
    createdAt: ts('created_at').notNull().defaultNow(),
    updatedAt: ts('updated_at')
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    check('food_analysis_score_range', sql`${t.score} IS NULL OR (${t.score} >= 0 AND ${t.score} <= 100)`),
    check('food_analysis_ean_format', sql`${t.ean} IS NULL OR ${t.ean} ~ '^([0-9]{8}|[0-9]{13})$'`),
    check('food_analysis_source', sql`${t.source} IN ('photo', 'openpetfoodfacts', 'openfoodfacts', 'maxizoo', 'marque')`),
  ],
)

export type FicheCheckStatus = 'ok' | 'doubt' | 'rejected'

/**
 * Fiches ouvertes à Google, une par recette (cle = recipeKey). `actif` faux : retirée de l'index depuis le tableau
 * de bord, son adresse courte redirige vers la fiche habituelle en noindex et peut revenir sans changer.
 */
export const ficheIndex = app.table('fiche_index', {
  foodAnalysisId: uuid('food_analysis_id')
    .primaryKey()
    .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
  type: text('type').$type<'croquettes' | 'patees' | 'friandises'>().notNull(),
  court: text('court').notNull().unique(),
  cle: text('cle').notNull().unique(),
  nom: text('nom').notNull(),
  actif: boolean('actif').notNull().default(true),
  updatedAt: ts('updated_at').notNull().defaultNow(),
})

/**
 * Contrôle IA d'une fiche (scripts/check-fiches-ai.ts) : le modèle juge, il ne corrige rien. Table à
 * part : écrire ici ne touche ni food_analysis.updated_at (lastmod du sitemap) ni reviewed (indexation
 * et schéma d'avis). content_hash vaut md5(extracted::text) au moment du contrôle : une fiche modifiée
 * depuis redevient « à contrôler ». rejected retire la fiche des listes publiques, sans la supprimer.
 */
export const foodCheck = app.table(
  'food_check',
  {
    foodAnalysisId: uuid('food_analysis_id')
      .primaryKey()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    status: text('status').$type<FicheCheckStatus>().notNull(),
    /** Raison courte, pour le tableau de bord seulement */
    reason: text('reason').notNull(),
    model: text('model').notNull(),
    contentHash: text('content_hash').notNull(),
    inputTokens: integer('input_tokens').notNull().default(0),
    outputTokens: integer('output_tokens').notNull().default(0),
    checkedAt: ts('checked_at').notNull().defaultNow(),
  },
  (t) => [check('food_check_status', sql`${t.status} IN ('ok', 'doubt', 'rejected')`), index('food_check_status_idx').on(t.status)],
)

export const scanHistory = app.table(
  'scan_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    foodAnalysisId: uuid('food_analysis_id')
      .notNull()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    /** true : analyse resservie depuis le cache, sans appel au fournisseur d'IA */
    fromCache: boolean('from_cache').notNull().default(false),
    createdAt: ts('created_at').notNull().defaultNow(),
  },
  (t) => [index('scan_history_user_idx').on(t.userId, t.createdAt), index('scan_history_created_idx').on(t.createdAt)],
)

/** « Mes aliments » : produits gardés par un compte, une ligne par fiche. */
export const foodFavorite = app.table(
  'food_favorite',
  {
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    foodAnalysisId: uuid('food_analysis_id')
      .notNull()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    createdAt: ts('created_at').notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.foodAnalysisId] })],
)

/**
 * Versions passées d'une fiche, écrites par le déclencheur food_analysis_history (migration 0017) dès que sa
 * composition change, quelle que soit la source. Sert aux futures alertes « la recette a changé ».
 */
export const foodAnalysisHistory = app.table(
  'food_analysis_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    foodAnalysisId: uuid('food_analysis_id')
      .notNull()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    extracted: jsonb('extracted').notNull(),
    score: smallint('score'),
    source: text('source').notNull(),
    validFrom: ts('valid_from').notNull(),
    recordedAt: ts('recorded_at').notNull().defaultNow(),
  },
  (t) => [index('food_analysis_history_fiche_idx').on(t.foodAnalysisId, t.recordedAt)],
)

/**
 * Prix Maxi Zoo du jour (fichier Awin, import de nuit, décision du propriétaire du 2026-11-12) : prix, prix au kilo
 * donné par Maxi Zoo, ancien prix quand le produit est en promotion. Affiché à côté de la note, jamais dans son calcul.
 */
export const foodPrice = app.table('food_price', {
  foodAnalysisId: uuid('food_analysis_id')
    .primaryKey()
    .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
  prix: numeric('prix', { precision: 8, scale: 2, mode: 'number' }).notNull(),
  prixKg: numeric('prix_kg', { precision: 8, scale: 2, mode: 'number' }),
  prixAncien: numeric('prix_ancien', { precision: 8, scale: 2, mode: 'number' }),
  majLe: ts('maj_le').notNull().defaultNow(),
})

/** Même produit chez Amazon (API Creators, relevé chaque nuit) : page exacte, prix et prix au kilo. Affiché à côté de Maxi Zoo,
 *  jamais dans la note. Une ligne par fiche, remplacée à chaque relevé ; dispo = false quand Amazon ne le vend plus. */
export const foodAmazon = app.table('food_amazon', {
  foodAnalysisId: uuid('food_analysis_id')
    .primaryKey()
    .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
  asin: text('asin').notNull(),
  titre: text('titre').notNull(),
  prix: numeric('prix', { precision: 8, scale: 2, mode: 'number' }),
  prixKg: numeric('prix_kg', { precision: 8, scale: 2, mode: 'number' }),
  poidsKg: numeric('poids_kg', { precision: 8, scale: 3, mode: 'number' }),
  dispo: boolean('dispo').notNull().default(true),
  majLe: ts('maj_le').notNull().defaultNow(),
})

/**
 * Flux produits des partenaires Affilae (Franklin, Ultra Premium Direct ; relevé chaque nuit par scripts/flux-partenaires.ts) :
 * une ligne par article du flux (une taille). Rattachement aux fiches dans partner_fiche. Sert au lien d'achat du produit
 * exact ; jamais à la note, jamais à la composition de la fiche.
 */
export const partnerOffer = app.table(
  'partner_offer',
  {
    partner: text('partner').notNull(),
    offerId: text('offer_id').notNull(),
    titre: text('titre').notNull(),
    typeProduit: text('type_produit'),
    taille: text('taille'),
    gtin: text('gtin'),
    /** Chemin du produit chez le marchand (/produits/… ou /products/…), sans paramètres */
    chemin: text('chemin').notNull(),
    lien: text('lien').notNull(),
    image: text('image'),
    prix: numeric('prix', { precision: 8, scale: 2, mode: 'number' }),
    prixPromo: numeric('prix_promo', { precision: 8, scale: 2, mode: 'number' }),
    dispo: boolean('dispo').notNull().default(true),
    vuLe: ts('vu_le').notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.partner, t.offerId] }), index('partner_offer_chemin_idx').on(t.partner, t.chemin)],
)

/** Fiche reconnue dans un flux partenaire : un produit (chemin) peut servir plusieurs fiches (photo et page de la marque). */
export const partnerFiche = app.table('partner_fiche', {
  foodAnalysisId: uuid('food_analysis_id')
    .primaryKey()
    .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
  partner: text('partner').notNull(),
  chemin: text('chemin').notNull(),
  /** gtin · adresse · nom : comment la fiche a été reconnue */
  rattachement: text('rattachement').notNull(),
  majLe: ts('maj_le').notNull().defaultNow(),
})

/** Un relevé par fiche et par jour : plus bas prix récent, promotions passées. */
export const foodPriceHistory = app.table(
  'food_price_history',
  {
    foodAnalysisId: uuid('food_analysis_id')
      .notNull()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    jour: date('jour', { mode: 'string' }).notNull(),
    prix: numeric('prix', { precision: 8, scale: 2, mode: 'number' }).notNull(),
    prixKg: numeric('prix_kg', { precision: 8, scale: 2, mode: 'number' }),
    prixAncien: numeric('prix_ancien', { precision: 8, scale: 2, mode: 'number' }),
  },
  (t) => [primaryKey({ columns: [t.foodAnalysisId, t.jour] })],
)

export const scanUsage = app.table(
  'scan_usage',
  {
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    /** Mois au format AAAA-MM (UTC) */
    month: text('month').notNull(),
    count: integer('count').notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.userId, t.month] }), check('scan_usage_month_format', sql`${t.month} ~ '^[0-9]{4}-[0-9]{2}$'`)],
)

/** Signalements d'erreur de lecture (AI Act : l'utilisateur peut contester une lecture IA). */
export const scanReport = app.table(
  'scan_report',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    foodAnalysisId: uuid('food_analysis_id')
      .notNull()
      .references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    message: text('message').notNull(),
    createdAt: ts('created_at').notNull().defaultNow(),
    /** Traité dans le tableau de bord (fiche corrigée ou signalement écarté) ; null : à traiter */
    handledAt: ts('handled_at'),
  },
  (t) => [index('scan_report_analysis_idx').on(t.foodAnalysisId)],
)

export type FoodAnalysis = typeof foodAnalysis.$inferSelect
export type FoodCheck = typeof foodCheck.$inferSelect
