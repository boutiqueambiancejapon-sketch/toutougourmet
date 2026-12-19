import { boolean, date, index, integer, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { dog } from './dogs'

// @cdc V3 lot 3 — rappels et soins saisis par le maître (antiparasitaire, vermifuge, vaccin,
// toilettage). Les dates viennent de lui, jamais de nous : aucun calendrier de soin proposé.
// Un e-mail la veille (scripts/rappel-confirmation.ts, passage de 18 h), une fois par date.
export const dogReminder = app.table(
  'dog_reminder',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dogId: uuid('dog_id').notNull().references(() => dog.id, { onDelete: 'cascade' }),
    userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
    /** antiparasitaire | vermifuge | vaccin | toilettage | autre */
    kind: text('kind').notNull(),
    label: text('label').notNull(),
    note: text('note'),
    /** Prochaine date (AAAA-MM-JJ), avancée après l'envoi si le rappel se répète */
    dueOn: date('due_on').notNull(),
    /** Tous les N mois ; null = une seule fois */
    everyMonths: integer('every_months'),
    email: boolean('email').notNull().default(true),
    /** Date de l'échéance déjà annoncée par e-mail */
    notifiedFor: date('notified_for'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('dog_reminder_dog_idx').on(t.dogId), index('dog_reminder_due_idx').on(t.dueOn)],
)

export type DogReminder = typeof dogReminder.$inferSelect
