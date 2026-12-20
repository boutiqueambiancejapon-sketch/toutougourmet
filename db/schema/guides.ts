import { primaryKey, text, timestamp } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'

// @cdc V3 lot 5 — guide PDF du mois : un e-mail par compte et par guide (la ligne empêche le doublon).
export const guideSend = app.table(
  'guide_send',
  {
    guideId: text('guide_id').notNull(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    sentAt: timestamp('sent_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.guideId, t.userId] })],
)
