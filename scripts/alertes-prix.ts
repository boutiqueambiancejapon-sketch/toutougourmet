// Alertes prix des fiches (V3 lot 2) : pour chaque alerte confirmée et active, compare le prix au kilo du jour (Maxi Zoo,
// Amazon relevé depuis moins de 70 minutes) au seuil choisi, et écrit l'e-mail. Un e-mail par alerte et par 7 jours au plus.
//   tsx scripts/alertes-prix.ts            → essai : liste les e-mails qui partiraient, n'envoie rien
//   ALERTES_PRIX_ENVOI=1 tsx scripts/alertes-prix.ts → envoi réel (à activer seulement après accord du propriétaire)
// Les alertes « promos » ne sont pas encore envoyées : leur e-mail hebdomadaire reste à écrire.
import { alertePrixEmail } from '../lib/server/alertes-prix/emails'
import { getPool } from '../lib/server/db'
import { sendTransactionalEmail } from '../lib/server/mailer'

async function main(): Promise<void> {
  const pool = getPool()
  if (!pool) throw new Error('DATABASE_URL manquant')
  const envoi = process.env.ALERTES_PRIX_ENVOI === '1'
  const { rows } = await pool.query<{ id: string; email: string; token: string; seuil_kg: string; slug: string; produit: string; mz_kg: string | null; mz_prix: string | null; amz_kg: string | null; amz_prix: string | null }>(
    `SELECT a.id, a.email, a.token, a.seuil_kg, f.slug, concat_ws(' ', f.brand, f.product) AS produit,
            p.prix_kg AS mz_kg, p.prix AS mz_prix, z.prix_kg AS amz_kg, z.prix AS amz_prix
       FROM app.price_alert a JOIN app.food_analysis f ON f.id = a.food_analysis_id
       LEFT JOIN app.food_price p ON p.food_analysis_id = f.id AND p.maj_le > now() - interval '2 days'
       LEFT JOIN app.food_amazon z ON z.food_analysis_id = f.id AND z.dispo AND z.maj_le > now() - interval '70 minutes'
      WHERE a.cible = 'fiche' AND a.confirme_le IS NOT NULL AND a.arrete_le IS NULL AND a.seuil_kg IS NOT NULL AND NOT f.discarded
        AND (a.dernier_envoi IS NULL OR a.dernier_envoi < now() - interval '7 days')`,
  )
  let n = 0
  for (const r of rows) {
    const offres = [
      { magasin: 'Maxi Zoo', kg: r.mz_kg, prix: r.mz_prix },
      { magasin: 'Amazon', kg: r.amz_kg, prix: r.amz_prix },
    ].filter((o) => o.kg !== null && o.prix !== null).map((o) => ({ magasin: o.magasin, prixKg: Number(o.kg), prix: Number(o.prix) }))
    const bas = offres.sort((a, b) => a.prixKg - b.prixKg)[0]
    if (!bas || bas.prixKg >= Number(r.seuil_kg)) continue
    n++
    const mail = alertePrixEmail(r.email, r.token, { produit: r.produit, slug: r.slug, magasin: bas.magasin, prix: bas.prix, prixKg: bas.prixKg, seuilKg: Number(r.seuil_kg) })
    if (!envoi) { console.log(`essai : « ${mail.subject} » (${bas.magasin}, ${bas.prixKg} €/kg, seuil ${r.seuil_kg})`); continue }
    await sendTransactionalEmail(mail)
    await pool.query('UPDATE app.price_alert SET dernier_envoi = now() WHERE id = $1', [r.id])
  }
  console.log(`${rows.length} alertes actives lues, ${n} sous leur seuil${envoi ? ', e-mails envoyés' : ' (essai, rien envoyé)'}`)
  await pool.end()
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
