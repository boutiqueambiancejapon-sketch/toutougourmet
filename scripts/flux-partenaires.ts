// Relevé de nuit des flux produits Affilae de Franklin et d'Ultra Premium Direct (toutou-flux-partenaires.timer, 10/12/2026).
// Prix, prix promo, disponibilité, photo et adresse de chaque article rangés dans app.partner_offer, rattachés aux fiches
// (app.partner_fiche : code-barres, adresse du produit, puis marque et nom). N'écrit jamais dans app.food_analysis : ni composition, ni note.
// Adresses des flux : UPD_FLUX et FRANKLIN_FLUX_CSV dans /srv/toutou/shared/.env (jamais affichées).
//   tsx scripts/flux-partenaires.ts                      : relevé et écriture
//   tsx scripts/flux-partenaires.ts --essai              : relevé sans écriture, avec le détail des rattachements
//   tsx scripts/flux-partenaires.ts --upd=f.csv --franklin=f.csv : lit des copies locales au lieu des adresses
import { readFileSync } from 'node:fs'
import pg from 'pg'
import { articleFranklin, articleUpd, cheminProduit, lireCsv, nomNormal, rattacher, type ArticleFlux, type FicheCandidate, type Partenaire } from '../lib/scanner/flux'
import { partnerBrand } from '../lib/scanner/seo'

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3)
const essai = process.argv.includes('--essai')

async function lire(env: string, fichier: string | undefined): Promise<string> {
  if (fichier) return readFileSync(fichier, 'utf8')
  const url = process.env[env]
  if (!url) throw new Error(`${env} manquant`)
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000), cache: 'no-store' })
  if (!res.ok) throw new Error(`${env} : réponse ${res.status}`)
  return res.text()
}

async function main(): Promise<void> {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL manquant')
  const flux: { partner: Partenaire; articles: ArticleFlux[] }[] = []
  for (const [partner, env, fichier, sep, lecture] of [
    ['ultra-premium-direct', 'UPD_FLUX', arg('upd'), '|', articleUpd],
    ['franklin', 'FRANKLIN_FLUX_CSV', arg('franklin'), ',', articleFranklin],
  ] as const) {
    try {
      const lignes = lireCsv(await lire(env, fichier), sep)
      const articles = lignes.map(lecture).filter((a): a is ArticleFlux => a !== null)
      // Flux vide ou cassé : on garde le relevé précédent plutôt que de tout marquer indisponible.
      if (articles.length < 10) throw new Error(`${articles.length} articles lisibles sur ${lignes.length} lignes`)
      flux.push({ partner, articles })
    } catch (e) {
      console.error(`${partner} : flux illisible, relevé précédent gardé (${e instanceof Error ? e.message : String(e)})`)
    }
  }
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
  const partnerFiches = JSON.parse(readFileSync('data/partner-fiches.json', 'utf8')) as { brand: string; product: string; url: string }[]
  const cheminDe = new Map(partnerFiches.map((p) => [nomNormal(`${p.brand} ${p.product}`), cheminProduit(p.url)]))
  const { rows } = await pool.query<{ id: string; brand: string; product: string | null; ean: string | null }>(
    `SELECT id, brand, product, ean FROM app.food_analysis WHERE NOT discarded AND brand IS NOT NULL AND (brand ILIKE '%franklin%' OR brand ILIKE '%ultra%premium%')`,
  )
  const fiches: FicheCandidate[] = rows.flatMap((r) => {
    const slug = partnerBrand(r.brand)?.slug
    if (slug !== 'franklin' && slug !== 'ultra-premium-direct') return []
    return [{ id: r.id, partner: slug, product: r.product, ean: r.ean, chemin: cheminDe.get(nomNormal(`${r.brand} ${r.product ?? ''}`)) ?? null }]
  })
  for (const { partner, articles } of flux) {
    const fichesPartenaire = fiches.filter((f) => f.partner === partner)
    const liens = rattacher(articles, fichesPartenaire)
    const debut = new Date()
    if (!essai) {
      for (const a of articles) {
        await pool.query(
          `INSERT INTO app.partner_offer (partner, offer_id, titre, type_produit, taille, gtin, chemin, lien, image, prix, prix_promo, dispo, vu_le)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
           ON CONFLICT (partner, offer_id) DO UPDATE SET titre = $3, type_produit = $4, taille = $5, gtin = $6, chemin = $7, lien = $8,
             image = $9, prix = $10, prix_promo = $11, dispo = $12, vu_le = $13`,
          [a.partner, a.offerId, a.titre, a.typeProduit, a.taille, a.gtin, a.chemin, a.lien, a.image, a.prix, a.prixPromo, a.dispo, debut],
        )
      }
      // Article sorti du flux : gardé en base, marqué indisponible.
      await pool.query('UPDATE app.partner_offer SET dispo = false WHERE partner = $1 AND vu_le < $2', [partner, debut])
      for (const [id, r] of liens) {
        await pool.query(
          `INSERT INTO app.partner_fiche (food_analysis_id, partner, chemin, rattachement, maj_le) VALUES ($1, $2, $3, $4, now())
           ON CONFLICT (food_analysis_id) DO UPDATE SET partner = $2, chemin = $3, rattachement = $4, maj_le = now()`,
          [id, r.partner, r.chemin, r.rattachement],
        )
      }
      // Fiche plus reconnue : son bouton revient au lien général du partenaire.
      await pool.query('DELETE FROM app.partner_fiche WHERE partner = $1 AND maj_le < $2', [partner, debut])
    }
    const types = new Map<string, string>()
    for (const a of articles) types.set(a.chemin, a.typeProduit ?? 'sans type')
    const servis = new Set([...liens.values()].map((r) => r.chemin))
    const sans = new Map<string, number>()
    for (const [chemin, type] of types) if (!servis.has(chemin)) sans.set(type, (sans.get(type) ?? 0) + 1)
    const via = [...liens.values()]
    console.log(`${partner} : ${articles.length} articles, ${types.size} produits ; ${liens.size}/${fichesPartenaire.length} fiches rattachées à ${servis.size} produits (${['gtin', 'adresse', 'nom'].map((v) => `${v} ${via.filter((r) => r.rattachement === v).length}`).join(', ')})`)
    console.log(`  produits sans fiche (${types.size - servis.size}) : ${[...sans].sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ${n}`).join(' · ')}`)
    const orphelines = fichesPartenaire.filter((f) => !liens.has(f.id))
    if (orphelines.length) console.log(`  fiches absentes du flux : ${orphelines.map((f) => f.product).join(' · ')}`)
    if (essai) for (const f of fichesPartenaire) { const r = liens.get(f.id); if (r) console.log(`  ${r.rattachement} ${r.chemin} → ${f.product}`) }
  }
  await pool.end()
  if (flux.length < 2) process.exit(1)
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
