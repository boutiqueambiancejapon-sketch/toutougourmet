import { sql } from 'drizzle-orm'
import { check, date, index, integer, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { dog } from './dogs'

// @cdc V3 lot 3 — carnet partagé : qui a donné quoi aujourd'hui (repas, friandise, promenade,
// soin). Une ligne par geste noté. `day` est la date à Paris, pour que « aujourd'hui » soit le même
// pour toute la maison. Un repas se note une fois par créneau et par jour (« déjà donné »).
// author_name garde le prénom affiché même si le compte de l'auteur part.

export const LOG_KINDS = ['repas', 'friandise', 'promenade', 'soin'] as const
export const MEAL_SLOTS = ['matin', 'midi', 'gouter', 'soir'] as const

export const dogLog = app.table(
  'dog_log',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dogId: uuid('dog_id')
      .notNull()
      .references(() => dog.id, { onDelete: 'cascade' }),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    authorName: text('author_name').notNull(),
    day: date('day', { mode: 'string' }).notNull(),
    kind: text('kind', { enum: LOG_KINDS }).notNull(),
    /** Créneau du repas (matin, midi, gouter, soir) ; null pour le reste */
    slot: text('slot', { enum: MEAL_SLOTS }),
    grams: integer('grams'),
    minutes: integer('minutes'),
    /** Friandise donnée, soin fait, lieu de la promenade (60 caractères au plus) */
    label: text('label'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('dog_log_dog_day_idx').on(t.dogId, t.day),
    check('dog_log_kind_values', sql`${t.kind} IN ('repas', 'friandise', 'promenade', 'soin')`),
    check('dog_log_grams_range', sql`${t.grams} IS NULL OR (${t.grams} > 0 AND ${t.grams} <= 3000)`),
    check('dog_log_minutes_range', sql`${t.minutes} IS NULL OR (${t.minutes} > 0 AND ${t.minutes} <= 600)`),
    check('dog_log_label_length', sql`${t.label} IS NULL OR char_length(${t.label}) <= 60`),
  ],
)

export type DogLog = typeof dogLog.$inferSelect
