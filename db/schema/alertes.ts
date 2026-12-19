import { index, numeric, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { foodAnalysis } from './scanner'

// @cdc V3 lot 2 — alertes prix par e-mail (fiches et /promo-croquettes-chien). Double accord : l'alerte ne vit qu'après le clic
// du lien de confirmation (confirme_le). Arrêt en un clic (arrete_le), adresse utilisée pour rien d'autre.
const ts = (name: string) => timestamp(name, { withTimezone: true })

export const priceAlert = app.table(
  'price_alert',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    /** Fiche suivie ; null pour une alerte « promos » */
    foodAnalysisId: uuid('food_analysis_id').references(() => foodAnalysis.id, { onDelete: 'cascade' }),
    /** « fiche » ou « promos » */
    cible: text('cible').notNull().default('fiche'),
    /** Seuil au kilo (fiche) : on prévient quand le prix au kilo passe dessous */
    seuilKg: numeric('seuil_kg', { precision: 8, scale: 2, mode: 'number' }),
    token: text('token').notNull().unique(),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    /** Page d'où vient l'alerte (mesure) */
    source: text('source'),
    creeLe: ts('cree_le').notNull().defaultNow(),
    confirmeLe: ts('confirme_le'),
    dernierEnvoi: ts('dernier_envoi'),
    arreteLe: ts('arrete_le'),
  },
  (t) => [index('price_alert_email_idx').on(t.email), index('price_alert_food_idx').on(t.foodAnalysisId)],
)

export type PriceAlert = typeof priceAlert.$inferSelect
