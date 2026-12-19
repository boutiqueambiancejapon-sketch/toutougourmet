import { toGo } from '@/lib/go'
import { AMAZON_TAG } from '@/lib/server/amazon'
import { wishSearchUrl } from '@/lib/compte/santa'

// @cdc V3 lot 5 — liste d'envies d'un chien : chaque envie ouvre la recherche Amazon (lien partenaire
// par /go). Pas de prix inventé : le prix se lit chez le marchand.
export function WishList({ dogName, wishes, dark = false, cta = 'santa-envie' }: { dogName: string; wishes: string[]; dark?: boolean; cta?: string }) {
  if (!wishes.length) return <p className="m-0">{`${dogName} n'a pas encore écrit sa liste. Elle s'affichera ici.`}</p>
  return (
    <div className="flex flex-col gap-1.5">
      <b>{`La liste de ${dogName}`}</b>
      <ul role="list" className="m-0 flex list-none flex-col gap-1 p-0">
        {wishes.map((w) => (
          <li key={w} className="flex items-baseline gap-2">
            <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-orange" />
            <a href={toGo(wishSearchUrl(w, AMAZON_TAG))} rel="sponsored nofollow noopener" target="_blank" data-cta={cta} className={`underline underline-offset-2 ${dark ? 'text-cream' : 'text-orange-ink'}`}>
              {`${w} · voir chez Amazon`}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
