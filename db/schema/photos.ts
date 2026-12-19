import { customType, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { app } from './app'
import { user } from './auth'
import { dog } from './dogs'

// @cdc compte V3 — photo du chien envoyée par le maître (accueil du chien, maquette compte.html).
// Réduite à 640 px en WebP avant stockage (60 Ko environ) ; servie seulement à son maître.
const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'bytea' })

export const dogPhoto = app.table('dog_photo', {
  dogId: uuid('dog_id').primaryKey().references(() => dog.id, { onDelete: 'cascade' }),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  image: bytea('image').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})
