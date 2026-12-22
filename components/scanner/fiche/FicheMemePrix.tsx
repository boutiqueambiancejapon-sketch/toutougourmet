import { FicheLien } from '../FicheLien'
import { toGo } from '@/lib/go'
import { euros } from '@/lib/scanner/prix'
import type { MemePrix } from '@/lib/server/meme-prix'
import { ProductPhoto } from '../ProductPhoto'

// @cdc V3 lot 2 — trois aliments mieux notés pour le même prix au kilo (maquette scanner-boutique.html#resultat).

export function FicheMemePrix({ items, score, prixKg, mot }: { items: MemePrix[]; score: number; prixKg: number; mot: string }) {
  if (!items.length) return null
  const bas = Math.min(...items.map((i) => i.prixKg), prixKg)
  const haut = Math.max(...items.map((i) => i.prixKg), prixKg)
  return (
    <section aria-labelledby="meme-prix" className="flex flex-col gap-3">
      <h2 id="meme-prix" className="m-0 font-display text-2xl font-black text-ink">{`Quelles ${mot} mieux notées pour le même prix ?`}</h2>
      <p className="m-0 text-base leading-relaxed text-ink-2">{`Entre ${euros(bas)} et ${euros(haut)} le kilo chez Maxi Zoo, prix du jour.`}</p>
      <ul role="list" className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
        {items.map((i) => {
          const d = Math.round((i.prixKg - prixKg) * 100) / 100
          return (
            <li key={i.slug} className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4">
              <p className="m-0 flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green-bg font-display text-lg font-black text-green-ink">{i.score}</span>
                <ProductPhoto src={i.imageUrl} />
              </p>
              <FicheLien slug={i.slug} className="font-semibold leading-snug text-ink underline-offset-2 hover:underline [overflow-wrap:anywhere]">{i.nom}</FicheLien>
              <p className="m-0 text-sm text-ink-2">
                <span className="font-semibold text-green-ink">{`+${i.score - score} points`}</span>
                {` · ${euros(i.prixKg)} le kg${d === 0 ? ', même prix' : `, ${euros(Math.abs(d))} de ${d < 0 ? 'moins' : 'plus'}`}`}
              </p>
              <a href={toGo(i.buyUrl)} rel="sponsored nofollow noopener" target="_blank" data-cta="fiche-meme-prix" className="mt-auto inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control border border-line-2 bg-paper px-4 font-semibold text-ink no-underline hover:underline">
                Voir chez Maxi Zoo
              </a>
            </li>
          )
        })}
      </ul>
      <p className="m-0 text-sm text-ink-2">Liens partenaires : on touche une commission si tu commandes. Le tri suit la note, qui ne dépend d&apos;aucun partenaire.</p>
    </section>
  )
}
