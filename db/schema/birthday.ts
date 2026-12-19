import { sql } from 'drizzle-orm'
import { boolean, check, index, integer, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { dog } from './dogs'

// @cdc V3 lot 5 — anniversaire du chien. Une page publique par chien (/k/<prénom>-<4 signes>), hors
// Google : invitation, liste d'envies (recherches Amazon par /go), livre d'or. Le maître reçoit un
// e-mail 7 jours avant (notified_year évite le doublon dans l'année).

export const dogBirthday = app.table(
  'dog_birthday',
  {
    dogId: uuid('dog_id')
      .primaryKey()
      .references(() => dog.id, { onDelete: 'cascade' }),
    slug: text('slug').notNull(),
    /** Lieu et heure de la fête, tapés par le maître (facultatif) */
    party: text('party'),
    wishes: text('wishes').array().notNull().default(sql`'{}'::text[]`),
    email: boolean('email').notNull().default(true),
    notifiedYear: integer('notified_year'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('dog_birthday_slug_idx').on(t.slug),
    check('dog_birthday_party_length', sql`${t.party} IS NULL OR char_length(${t.party}) BETWEEN 1 AND 80`),
    check('dog_birthday_wishes', sql`cardinality(${t.wishes}) <= 5`),
  ],
)

export const birthdayMessage = app.table(
  'birthday_message',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dogId: uuid('dog_id')
      .notNull()
      .references(() => dog.id, { onDelete: 'cascade' }),
    /** Chien qui signe, et son maître (facultatif) */
    fromDog: text('from_dog').notNull(),
    fromOwner: text('from_owner'),
    body: text('body').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('birthday_message_dog_idx').on(t.dogId, t.createdAt),
    check('birthday_message_names', sql`char_length(${t.fromDog}) BETWEEN 1 AND 30 AND (${t.fromOwner} IS NULL OR char_length(${t.fromOwner}) BETWEEN 1 AND 30)`),
    check('birthday_message_body', sql`char_length(${t.body}) BETWEEN 1 AND 280`),
  ],
)

export type DogBirthday = typeof dogBirthday.$inferSelect
export type BirthdayMessage = typeof birthdayMessage.$inferSelect
