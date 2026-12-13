import Link from 'next/link'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import { rankedRecipes } from '@/lib/server/rankings'

// @cdc accueil — bande « Scanner » : un vrai produit noté en exemple (note moyenne, pour montrer les deux côtés) et le
// nombre réel de recettes notées. Aucun chiffre inventé.

export async function HomeScanner() {
  const list = await rankedRecipes()
  const ex = list.find((r) => r.noun === 'croquettes' && r.score >= 62 && r.score <= 74 && r.protein !== null && r.ingredients[0])
  return (
    <section aria-labelledby="scanner" className="grid items-center gap-4 rounded-hero bg-ink px-5 py-6 text-cream md:grid-cols-[1.3fr_1fr] md:px-8">
      <div>
        <h2 id="scanner" className="m-0 mb-2 font-display text-2xl font-black text-cream">Ses croquettes sont-elles bonnes ?</h2>
        <p className="m-0 mb-4 text-cream/85">{`Prends en photo la composition du paquet : une note sur 100, critère par critère. ${list.length} recettes déjà notées.`}</p>
        <Link href="/scanner" className="inline-block whitespace-nowrap rounded-control bg-orange px-4 py-2.5 font-semibold !text-ink !no-underline shadow-[3px_3px_0_var(--cream)] hover:!underline">Scanner un paquet</Link>
      </div>
      {ex ? (
        <Link href={ex.href} className="flex items-center gap-3 rounded-card bg-paper px-4 py-3.5 !text-ink !no-underline hover:!underline">
          <span className="shrink-0 rounded-pill bg-amber-bg px-3 py-1 font-display text-2xl font-black text-amber-ink">{ex.score}</span>
          <span className="flex flex-col">
            <b>{`${displayBrand(ex.brand)} ${displayName(ex.name)}`}</b>
            <span className="text-sm text-ink-2">{`1er ingrédient : ${ex.ingredients[0].replace(/\s*\(.*$/, '').toLowerCase()} · ${String(ex.protein).replace('.', ',')} % de protéines`}</span>
          </span>
        </Link>
      ) : null}
    </section>
  )
}
