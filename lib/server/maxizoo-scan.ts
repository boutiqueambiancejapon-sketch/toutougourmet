import { statSync } from 'node:fs'
import { analyseLabel } from '@/lib/scanner/analyse'
import { maxiZooLabel, pageText, parseMaxiZooPage } from '@/lib/scanner/maxizoo'
import { loadFeedItems, type FeedItem } from '@/lib/scanner/maxizoo-feed'
import type { ExtractedLabel } from '@/lib/scanner/types'
import { getPool } from './db'

// @cdc V3 lot 2 — deuxième étage du scanner : code-barres absent de notre base mais présent dans le fichier Awin de Maxi Zoo.
// On lit la fiche Maxi Zoo (composition et constituants recopiés sans IA, comme l'import de nuit), notre barème note, la fiche
// entre dans la base avec son image, son lien exact et le prix du jour. Fichier relu seulement quand il change.

const FEED = process.env.MAXIZOO_FEED || '/srv/toutou/shared/maxizoo-feed.csv.gz'
const USER_AGENT = 'Mozilla/5.0 (compatible; ToutouGourmet/1.0; +https://www.toutou-gourmet.com)'

let index: { mtime: number; items: Map<string, FeedItem> } | null = null

function feedIndex(): Map<string, FeedItem> | null {
  try {
    const mtime = statSync(FEED).mtimeMs
    if (!index || index.mtime !== mtime) index = { mtime, items: new Map(loadFeedItems(FEED).map((i) => [i.ean, i])) }
    return index.items
  } catch {
    return null
  }
}

export type MaxiZooScan = { status: 'absent' } | { status: 'illisible'; brand: string; product: string } | { status: 'ok'; item: FeedItem; label: ExtractedLabel }

/** Produit du fichier Maxi Zoo pour ce code-barres, avec son étiquette lue sur la page. */
export async function maxiZooParEan(ean: string): Promise<MaxiZooScan> {
  const item = feedIndex()?.get(ean)
  if (!item) return { status: 'absent' }
  const page = await fetch(item.url, { headers: { 'User-Agent': USER_AGENT }, cache: 'no-store', signal: AbortSignal.timeout(8000) })
    .then(async (r) => (r.ok ? parseMaxiZooPage(pageText(await r.text())) : null))
    .catch(() => null)
  const label = page?.ok ? maxiZooLabel(item, page) : null
  if (!label || analyseLabel(label).score === null) return { status: 'illisible', brand: item.brand, product: item.name }
  return { status: 'ok', item, label }
}

/** Image, lien exact et prix du jour de la fiche créée (mêmes colonnes que l'import de nuit). */
export async function completerFicheMaxiZoo(foodAnalysisId: string, item: FeedItem): Promise<void> {
  const pool = getPool()
  if (!pool) return
  await pool.query('UPDATE app.food_analysis SET image_url = coalesce(image_url, $2), buy_url = coalesce(buy_url, $3) WHERE id = $1', [foodAnalysisId, item.image, item.buy])
  if (item.prix)
    await pool.query(
      `INSERT INTO app.food_price (food_analysis_id, prix, prix_kg, prix_ancien, maj_le) VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (food_analysis_id) DO UPDATE SET prix = EXCLUDED.prix, prix_kg = EXCLUDED.prix_kg, prix_ancien = EXCLUDED.prix_ancien, maj_le = now()`,
      [foodAnalysisId, item.prix, item.prixKg, item.prixAncien],
    )
}
