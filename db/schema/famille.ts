import { sql } from 'drizzle-orm'
import { check, date, index, primaryKey, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { dog } from './dogs'

// @cdc V3 lot 3 — famille et maîtres d'un chien. Une ligne par personne : le propriétaire
// principal (créée à l'ouverture de la page Famille), puis chaque invité. Le jeton (144 bits,
// base64url) est le lien d'invitation : il ouvre le carnet sans mot de passe tant que la ligne
// n'est pas retirée et, pour un dog sitter, seulement entre starts_on et ends_on. user_id se
// remplit si l'invité rattache le chien à son compte. L'adresse (place, place_note) n'est montrée
// qu'aux maîtres du chien, jamais au dog sitter ni sur la page du lien.

export const MEMBER_ROLES = ['proprietaire', 'coproprietaire', 'famille', 'dogsitter'] as const

export const dogMember = app.table(
  'dog_member',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dogId: uuid('dog_id')
      .notNull()
      .references(() => dog.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    role: text('role', { enum: MEMBER_ROLES }).notNull(),
    token: text('token'),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    startsOn: date('starts_on', { mode: 'string' }),
    endsOn: date('ends_on', { mode: 'string' }),
    place: text('place'),
    placeNote: text('place_note'),
    createdBy: text('created_by').references(() => user.id, { onDelete: 'set null' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
  },
  (t) => [
    index('dog_member_dog_idx').on(t.dogId),
    index('dog_member_user_idx').on(t.userId),
    uniqueIndex('dog_member_token_idx').on(t.token),
    check('dog_member_role_values', sql`${t.role} IN ('proprietaire', 'coproprietaire', 'famille', 'dogsitter')`),
    check('dog_member_name_length', sql`char_length(${t.name}) BETWEEN 1 AND 40`),
    check('dog_member_token_length', sql`${t.token} IS NULL OR length(${t.token}) >= 22`),
    check('dog_member_dates', sql`${t.endsOn} IS NULL OR ${t.startsOn} IS NULL OR ${t.endsOn} >= ${t.startsOn}`),
    check('dog_member_place_length', sql`(${t.place} IS NULL OR char_length(${t.place}) <= 60) AND (${t.placeNote} IS NULL OR char_length(${t.placeNote}) <= 120)`),
  ],
)

/** Chez qui est le chien tel jour (une personne par jour). */
export const dogStay = app.table(
  'dog_stay',
  {
    dogId: uuid('dog_id')
      .notNull()
      .references(() => dog.id, { onDelete: 'cascade' }),
    day: date('day', { mode: 'string' }).notNull(),
    memberId: uuid('member_id')
      .notNull()
      .references(() => dogMember.id, { onDelete: 'cascade' }),
  },
  (t) => [primaryKey({ columns: [t.dogId, t.day] })],
)

export type DogMember = typeof dogMember.$inferSelect
