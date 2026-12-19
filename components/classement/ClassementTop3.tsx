import Link from 'next/link'
import { titleTypo } from '@/lib/title-typo'
import type { Ligne } from './classement-data'
import { Bouton, Note, Prix, Vignette } from './ClassementLigne'

// @cdc V3 classement — le top 3 en cartes, le premier cerclé d'orange (maquette toutou-v3/classement.html).

export function ClassementTop3({ lignes }: { lignes: Ligne[] }) {
  if (lignes.length < 3) return null
  return (
    <section aria-labelledby="t-top" className="flex flex-col gap-2.5">
      <h2 id="t-top" className="m-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink">{titleTypo('Le top 3 du moment')}</h2>
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3">
        {lignes.slice(0, 3).map((l) => (
          <li key={l.key} className={`relative grid grid-cols-[72px_1fr] items-center gap-x-3 gap-y-1 rounded-[14px] bg-paper p-4 md:flex md:flex-col md:items-stretch md:gap-2 ${l.rang === 1 ? 'border-2 border-orange' : 'border border-line'}`}>
            <span className={`absolute top-2 left-2 grid size-6 place-items-center rounded-full text-xs font-semibold text-cream md:top-3 md:left-3 md:size-[30px] md:text-sm ${l.rang === 1 ? 'bg-orange' : 'bg-ink'}`}>{l.rang}</span>
            <span className="row-span-3 self-center md:self-center"><span className="md:hidden"><Vignette src={l.image} size={64} /></span><span className="hidden md:block"><Vignette src={l.image} size={110} /></span></span>
            <Link href={l.href} className="font-semibold leading-snug !text-ink !no-underline hover:!underline">{l.nom}</Link>
            <span className="flex items-center gap-2 text-[13px] text-ink-3"><Note ligne={l} />{l.premier ? <span>{`${l.premier} en premier`}</span> : null}</span>
            <span className="flex flex-wrap items-baseline gap-x-2 md:mt-auto"><Prix ligne={l} /></span>
            <span className="col-span-2 flex flex-col items-stretch gap-1 md:col-auto">
              <Bouton ligne={l} />
              {l.store ? <span className="text-center text-xs text-ink-3">{`chez ${l.store}`}</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
