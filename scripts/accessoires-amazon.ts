// Accessoires des repas pour la boutique Toutou (propriétaire, 12/12/2026) : pour chaque rayon de lib/boutique/accessoires.ts,
// recherche par l'API Amazon Creators, garde les produits pour chien dont le titre correspond au rayon, écrit app.accessoire
// (nouveaux produits ajoutés, prix et disponibilité mis à jour, produits absents depuis 3 jours retirés de l'affichage).
//   tsx scripts/accessoires-amazon.ts [--max=15] [--essai]
// Clés : AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET, AMAZON_PARTNER_TAG (/srv/toutou/shared/.env). Verrou commun Amazon.
import pg from 'pg'
import { RAYONS_ACCESSOIRES } from '../lib/boutique/accessoires'
import { PAUSE_MS, searchDetaille, type ItemDetaille } from './lib-amazon-api'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const CHIEN = /chien|dog/i
const NON = /chat uniquement|croquettes? chat\b|chat automatique|litière|cage|aquarium|oiseau|lapin|rongeur/i

async function main(): Promise<void> {
  for (const k of ['AMAZON_CREATORS_ID', 'AMAZON_CREATORS_SECRET', 'AMAZON_PARTNER_TAG', 'DATABASE_URL']) if (!process.env[k]) throw new Error(`${k} manquant`)
  const max = Number(/--max=(\d+)/.exec(process.argv.join(' '))?.[1] ?? 15)
  const essai = process.argv.includes('--essai')
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
  for (const rayon of RAYONS_ACCESSOIRES) {
    const vus = new Map<string, ItemDetaille>()
    for (const q of rayon.requetes) {
      for (const it of await searchDetaille(q, 10)) {
        if (!it.titre || !it.image || it.prix === null || !rayon.garde.test(it.titre) || !CHIEN.test(it.titre) || NON.test(it.titre)) continue
        // Variantes de couleur d'un même modèle : même marque et même prix, une seule fiche.
        const double = [...vus.values()].some((v) => v.marque === it.marque && v.prix === it.prix)
        if (!vus.has(it.asin) && !double) vus.set(it.asin, it)
      }
      await sleep(PAUSE_MS)
    }
    const garde = [...vus.values()].slice(0, max)
    console.log(`${rayon.slug} : ${garde.length} produits`)
    if (essai) { for (const it of garde) console.log(`  ${it.asin} ${it.prix} € · ${it.marque ?? '?'} · ${it.titre.slice(0, 70)}`); continue }
    for (const it of garde) {
      await pool.query(
        `INSERT INTO app.accessoire (asin, rayon, titre, marque, image, caracteristiques, prix, dispo, actif, maj_le)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true,now())
         ON CONFLICT (asin) DO UPDATE SET titre = EXCLUDED.titre, marque = EXCLUDED.marque, image = EXCLUDED.image,
           caracteristiques = EXCLUDED.caracteristiques, prix = EXCLUDED.prix, dispo = EXCLUDED.dispo, actif = true, maj_le = now()`,
        [it.asin, rayon.slug, it.titre, it.marque, it.image, JSON.stringify(it.caracteristiques.slice(0, 6)), it.prix, it.dispo],
      )
    }
  }
  if (!essai) await pool.query(`UPDATE app.accessoire SET actif = false WHERE maj_le < now() - interval '3 days'`)
  await pool.end()
}

main().catch((e: unknown) => { console.error(e instanceof Error ? e.message : e); process.exit(1) })
