import { isTherapeutic } from '@/lib/scanner/fiche-lists'
import { getPool } from './db'

// @cdc V3 lot 2 — « mieux notés pour le même prix » sous le bloc d'achat d'une fiche : même type d'aliment (sec, humide),
// au moins 5 points de plus, prix au kilo Maxi Zoo à ± 20 % du prix le plus bas du jour, lien exact. La note ne dépend
// d'aucun partenaire : le tri se fait sur la note, puis sur le prix.

export interface MemePrix {
  slug: string
  nom: string
  score: number
  prixKg: number
  buyUrl: string
  imageUrl: string | null
}

export async function mieuxNotesMemePrix(f: { id: string; type: string | null; score: number | null; brand: string | null }, prixKg: number | null): Promise<MemePrix[]> {
  const pool = getPool()
  if (!pool || f.score === null || !prixKg || (f.type !== 'sec' && f.type !== 'humide')) return []
  const { rows } = await pool
    .query<{ slug: string; brand: string | null; product: string | null; score: number; prix_kg: string; buy_url: string; image_url: string | null }>(
      `SELECT f.slug, f.brand, f.product, f.score, p.prix_kg, f.buy_url, f.image_url
         FROM app.food_analysis f JOIN app.food_price p ON p.food_analysis_id = f.id
        WHERE NOT f.discarded AND f.id <> $1 AND f.buy_url IS NOT NULL AND f.score >= $2 + 5
          AND f.extracted->>'typeAliment' = $3 AND coalesce(f.details->>'kind', 'complete') = 'complete'
          AND p.prix_kg BETWEEN $4 * 0.8 AND $4 * 1.2 AND p.maj_le > now() - interval '3 days'
        ORDER BY f.score DESC, p.prix_kg, f.slug
        LIMIT 12`,
      [f.id, f.score, f.type, prixKg],
    )
    .catch((err: unknown) => {
      console.error('[fiche] mieux notés au même prix', err instanceof Error ? err.message : err)
      return { rows: [] }
    })
  const vus = new Set<string>()
  const out: MemePrix[] = []
  for (const r of rows) {
    // Une recette par marque, pas de produit vétérinaire.
    const marque = (r.brand ?? '').toLowerCase()
    if (isTherapeutic(r) || vus.has(marque)) continue
    vus.add(marque)
    out.push({ slug: r.slug, nom: [r.brand, r.product].filter(Boolean).join(' '), score: r.score, prixKg: Number(r.prix_kg), buyUrl: r.buy_url, imageUrl: r.image_url })
    if (out.length === 3) break
  }
  return out
}
