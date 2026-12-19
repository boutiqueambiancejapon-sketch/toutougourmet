import { sql } from 'drizzle-orm'
import { check, index, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { dog } from './dogs'

// @cdc V3 lot 5 — copains du chien. Une ligne par invitation : le chien qui invite (dog_id), le
// jeton du lien envoyé sur WhatsApp, puis le chien qui accepte (friend_dog_id). L'amitié se lit dans
// les deux sens : chacun voit l'autre dans sa liste. Une invitation non acceptée reste « en attente ».

export const dogFriend = app.table(
  'dog_friend',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dogId: uuid('dog_id')
      .notNull()
      .references(() => dog.id, { onDelete: 'cascade' }),
    friendDogId: uuid('friend_dog_id').references(() => dog.id, { onDelete: 'cascade' }),
    /** Prénom du copain tapé par celui qui invite (facultatif) */
    invitedName: text('invited_name'),
    token: text('token').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
  },
  (t) => [
    index('dog_friend_dog_idx').on(t.dogId),
    index('dog_friend_friend_idx').on(t.friendDogId),
    uniqueIndex('dog_friend_token_idx').on(t.token),
    uniqueIndex('dog_friend_pair_idx').on(t.dogId, t.friendDogId),
    check('dog_friend_token_length', sql`length(${t.token}) >= 22`),
    check('dog_friend_name_length', sql`${t.invitedName} IS NULL OR char_length(${t.invitedName}) BETWEEN 1 AND 30`),
    check('dog_friend_not_self', sql`${t.friendDogId} IS NULL OR ${t.friendDogId} <> ${t.dogId}`),
  ],
)

export type DogFriend = typeof dogFriend.$inferSelect
