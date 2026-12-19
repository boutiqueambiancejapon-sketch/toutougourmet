import { search } from '@/scripts/lib-amazon-api'

// @cdc V3 lot 2 — troisième étage du scanner : le code-barres cherché sur Amazon.fr (API Creators). Amazon ne donne pas la
// composition : le titre sert à reconnaître le paquet et à préremplir la photo de l'étiquette. Une requête au plus par scan,
// 4 s au plus ; quota atteint ou clé absente : on passe à l'étage suivant sans rien afficher.

export interface AmazonEan {
  titre: string
  asin: string
}

export async function amazonParEan(ean: string): Promise<AmazonEan | null> {
  if (!process.env.AMAZON_CREATORS_ID || !process.env.AMAZON_CREATORS_SECRET || !process.env.AMAZON_PARTNER_TAG) return null
  const items = await Promise.race([search(ean), new Promise<null>((r) => setTimeout(() => r(null), 4000))]).catch((err: unknown) => {
    console.warn('[scanner] amazon par code-barres', err instanceof Error ? err.message : err)
    return null
  })
  // Trois résultats au plus : au-delà, Amazon a cherché des mots et non le code. Le nom reste modifiable avant la photo.
  const it = items && items.length > 0 && items.length <= 3 ? items[0] : null
  return it && it.titre ? { titre: it.titre.replace(/\s+/g, ' ').trim().slice(0, 120), asin: it.asin } : null
}
