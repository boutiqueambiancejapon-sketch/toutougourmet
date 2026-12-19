import type { BuyLink } from '@/lib/scanner/buy-link'
import type { FoodAnalysis } from '@/db/schema'
import type { OffreAmazon } from '@/lib/server/amazon'
import { mieuxNotesMemePrix } from '@/lib/server/meme-prix'
import { FicheBuy } from './FicheBuy'
import { FicheMemePrix } from './FicheMemePrix'

// @cdc V3 lot 2 — bloc d'achat d'une fiche : prix côte à côte et alerte prix, puis trois aliments mieux notés au même prix.

export async function FicheAchat({ row, buy, amazon, nom, mot }: { row: FoodAnalysis; buy: BuyLink | null; amazon: OffreAmazon | null; nom: string; mot: string }) {
  const kgs = [buy && !buy.amazon ? (buy.prix?.prixKg ?? null) : null, amazon?.prixKg ?? null].filter((n): n is number => n !== null)
  const prixKg = kgs.length ? Math.min(...kgs) : null
  const items = await mieuxNotesMemePrix({ id: row.id, type: row.extracted?.typeAliment ?? null, score: row.score, brand: row.brand }, prixKg)
  return (
    <>
      <FicheBuy link={buy} amazon={amazon} alerte={prixKg ? { foodAnalysisId: row.id, produit: nom } : null} />
      {prixKg && row.score !== null ? <FicheMemePrix items={items} score={row.score} prixKg={prixKg} mot={mot} /> : null}
    </>
  )
}
