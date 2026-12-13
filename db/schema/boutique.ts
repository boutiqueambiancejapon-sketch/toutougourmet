import { boolean, index, jsonb, numeric, text, timestamp } from 'drizzle-orm/pg-core'
import { app } from './app'

// @cdc boutique — accessoires des repas vendus sur Amazon (boîte à croquettes, distributeur, gamelle anti-glouton,
// pochette à friandises), relevés par l'API Amazon Creators chaque nuit (scripts/accessoires-amazon.ts, 12/12/2026).
// Pas de note de composition : on compare des critères lus dans la fiche Amazon (contenance, fermeture, matière).

export const accessoire = app.table(
  'accessoire',
  {
    asin: text('asin').primaryKey(),
    rayon: text('rayon').notNull(),
    titre: text('titre').notNull(),
    marque: text('marque'),
    image: text('image'),
    caracteristiques: jsonb('caracteristiques').$type<string[]>().notNull().default([]),
    prix: numeric('prix', { precision: 8, scale: 2, mode: 'number' }),
    dispo: boolean('dispo').notNull().default(true),
    actif: boolean('actif').notNull().default(true),
    ajouteLe: timestamp('ajoute_le', { withTimezone: true }).notNull().defaultNow(),
    majLe: timestamp('maj_le', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('accessoire_rayon_idx').on(t.rayon)],
)
