import { sql } from 'drizzle-orm'
import { check, date, index, integer, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { dog } from './dogs'

// @cdc V3 lot 5 — secret santa canin. Un groupe (organisateur, budget, date de remise) et ses chiens.
// Chaque chien a un jeton (144 bits) : son lien d'invitation, envoyé par WhatsApp ou e-mail.
// Le tirage remplit target_id d'un coup (aucun chien ne se tire lui-même) ; chaque maître découvre
// le sien en touchant la patte (revealed_at). La liste d'envies tient en 5 lignes de texte.

export const santaGroup = app.table(
  'santa_group',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: text('owner_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    budget: integer('budget').notNull(),
    exchangeOn: date('exchange_on', { mode: 'string' }),
    drawnAt: timestamp('drawn_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('santa_group_owner_idx').on(t.ownerId),
    check('santa_group_name_length', sql`char_length(${t.name}) BETWEEN 1 AND 60`),
    check('santa_group_budget', sql`${t.budget} BETWEEN 5 AND 200`),
  ],
)

export const santaMember = app.table(
  'santa_member',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    groupId: uuid('group_id')
      .notNull()
      .references(() => santaGroup.id, { onDelete: 'cascade' }),
    dogName: text('dog_name').notNull(),
    ownerName: text('owner_name').notNull(),
    token: text('token').notNull(),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    dogId: uuid('dog_id').references(() => dog.id, { onDelete: 'set null' }),
    wishes: text('wishes').array().notNull().default(sql`'{}'::text[]`),
    targetId: uuid('target_id'),
    revealedAt: timestamp('revealed_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('santa_member_group_idx').on(t.groupId),
    index('santa_member_user_idx').on(t.userId),
    uniqueIndex('santa_member_token_idx').on(t.token),
    check('santa_member_names', sql`char_length(${t.dogName}) BETWEEN 1 AND 30 AND char_length(${t.ownerName}) BETWEEN 1 AND 30`),
    check('santa_member_token_length', sql`length(${t.token}) >= 22`),
    check('santa_member_wishes', sql`cardinality(${t.wishes}) <= 5`),
  ],
)

export type SantaGroup = typeof santaGroup.$inferSelect
export type SantaMember = typeof santaMember.$inferSelect
