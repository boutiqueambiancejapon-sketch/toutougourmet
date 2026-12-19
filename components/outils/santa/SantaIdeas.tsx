import Link from 'next/link'
import { toGo } from '@/lib/go'
import { AMAZON_TAG } from '@/lib/server/amazon'
import { wishSearchUrl } from '@/lib/compte/santa'
import { ACCESSOIRES_PATH } from '@/lib/boutique/accessoires'

// @cdc V3 lot 5 — idées de cadeaux par budget pour le secret santa : nos rayons comparés (liens internes)
// ou une recherche Amazon (lien partenaire par /go). Aucun prix affiché ici : il se lit chez le marchand.

type Idea = { label: string; href: string; ext?: boolean }

const amazon = (q: string): Idea => ({ label: q, href: toGo(wishSearchUrl(q, AMAZON_TAG)), ext: true })

const BUDGETS: { budget: string; tone: string; ideas: Idea[] }[] = [
  {
    budget: 'Autour de 10 €',
    tone: 'bg-amber-bg',
    ideas: [{ label: 'Un paquet de friandises bien notées', href: '/meilleures-friandises' }, amazon('Tapis de léchage'), { label: 'Une pochette à friandises', href: `${ACCESSOIRES_PATH}/pochette-friandises` }],
  },
  {
    budget: 'Autour de 20 €',
    tone: 'bg-green-bg',
    ideas: [{ label: 'Une gamelle anti-glouton', href: `${ACCESSOIRES_PATH}/gamelle-anti-glouton` }, amazon('Jouet à remplir de friandises'), amazon('Jouet de réflexion')],
  },
  {
    budget: '30 € et plus',
    tone: 'bg-cream-2',
    ideas: [{ label: 'Une boîte à croquettes hermétique', href: `${ACCESSOIRES_PATH}/boite-croquettes` }, { label: 'Un distributeur de croquettes', href: `${ACCESSOIRES_PATH}/distributeur-croquettes` }, amazon('Panier pour chien')],
  },
]

export function SantaIdeas() {
  return (
    <div id="idees" className="flex scroll-mt-24 flex-col gap-3">
      <p>Un chien se moque du prix. Il aime ce qui se mâche, se renifle ou se mérite. Les jouets à remplir et les tapis de léchage l&apos;occupent un bon quart d&apos;heure, ce qui plaît aussi à son maître.</p>
      <ul role="list" className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
        {BUDGETS.map((b) => (
          <li key={b.budget} className={`flex flex-col gap-2 rounded-card p-4 ${b.tone}`}>
            <b className="font-display text-lg text-ink">{b.budget}</b>
            <ul role="list" className="m-0 flex list-none flex-col gap-1.5 p-0">
              {b.ideas.map((i) => (
                <li key={i.label} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-orange" />
                  {i.ext ? (
                    <a href={i.href} rel="sponsored nofollow noopener" target="_blank" data-cta="santa-idee">{`${i.label}, chez Amazon`}</a>
                  ) : (
                    <Link href={i.href}>{i.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p>
        Pour un cadeau fait maison, pas de chocolat, de raisin, de xylitol ni d&apos;os cuit : la liste complète est sur la <Link href="/fiche-aliments-dangereux">fiche des aliments dangereux</Link>. Un jouet doit rester plus gros que la gueule du chien qui le reçoit.
      </p>
    </div>
  )
}
