import Image from 'next/image'
import Link from 'next/link'
import { euros } from '@/lib/scanner/prix'
import { toGo } from '@/lib/go'
import type { Ligne } from './classement-data'

// @cdc V3 classement — une ligne du tableau : sur ordinateur une rangée, sous 860 px une carte compacte (maquette).

const pct = (n: number) => `${String(n).replace('.', ',')} %`

export function Note({ ligne, small = false }: { ligne: Pick<Ligne, 'score' | 'noteClass'>; small?: boolean }) {
  return (
    <span aria-label={`${ligne.score} sur 100`} className={`inline-grid shrink-0 place-items-center rounded-full font-bold ${small ? 'size-[34px] text-sm' : 'size-[38px] text-[15px]'} ${ligne.noteClass}`}>
      {ligne.score}
    </span>
  )
}

export function Vignette({ src, size = 48 }: { src: string | null; size?: number }) {
  if (!src) return <span aria-hidden="true" className="grid place-items-center rounded-[10px] bg-cream-2 font-display text-sm font-bold text-ink-2" style={{ width: size, height: size }}>TG</span>
  return <Image src={src} alt="" width={size} height={size} sizes={`${size}px`} className="block object-contain" style={{ width: size, height: size }} />
}

export function Prix({ ligne }: { ligne: Ligne }) {
  return (
    <>
      {ligne.prixKg !== null ? <span className="whitespace-nowrap font-bold">{`${euros(ligne.prixKg)}/kg`}</span> : <span className="text-[13px] text-ink-3">prix sur le site</span>}
      {ligne.moinsCher === 'principal' ? <span className="ml-1 whitespace-nowrap rounded-pill bg-green-bg px-1.5 py-0.5 text-[11px] font-bold text-green-ink">Moins cher</span> : null}
      {ligne.prix !== null ? <span className="block whitespace-nowrap text-xs text-ink-3">{euros(ligne.prix)}</span> : null}
      {ligne.autreHref && ligne.autreStore && ligne.autreKg !== null ? (
        <a href={toGo(ligne.autreHref)} rel="sponsored nofollow noopener" target="_blank" data-cta={ligne.autreStore === 'Amazon' ? 'classement-produit-amazon' : 'classement-produit'} data-rang="secondaire" className="block whitespace-nowrap text-xs text-ink-3 underline">
          {`${ligne.autreStore} : ${euros(ligne.autreKg)}/kg${ligne.moinsCher === 'secondaire' ? ', moins cher' : ''}`}
        </a>
      ) : null}
    </>
  )
}

export function Bouton({ ligne, small = false }: { ligne: Ligne; small?: boolean }) {
  if (!ligne.buyHref) return null
  return (
    <a href={toGo(ligne.buyHref)} rel="sponsored nofollow noopener" target="_blank" data-cta="classement-produit" data-rang="principal" className={`inline-flex items-center justify-center whitespace-nowrap rounded-pill bg-ink font-semibold !text-cream !no-underline hover:!underline ${small ? 'px-3 py-1.5 text-[13px]' : 'px-4 py-2 text-sm'}`}>
      Voir l’offre
    </a>
  )
}

export function ClassementLigne({ ligne }: { ligne: Ligne }) {
  const td = 'max-[860px]:p-0 max-[860px]:border-0 border-b border-line px-3 py-2.5 align-middle'
  return (
    <tr className="hover:bg-cream max-[860px]:mb-2 max-[860px]:grid max-[860px]:grid-cols-[52px_minmax(0,1fr)_auto] max-[860px]:items-start max-[860px]:gap-x-2.5 max-[860px]:gap-y-0.5 max-[860px]:rounded-xl max-[860px]:border max-[860px]:border-line max-[860px]:bg-paper max-[860px]:p-2.5">
      <td className={`${td} w-9 font-bold text-ink-3 max-[860px]:hidden`}>{ligne.rang}</td>
      <td className={`${td} relative max-[860px]:row-span-2`}>
        <span className="absolute -top-1 -left-1 z-[1] hidden size-[22px] place-items-center rounded-full bg-ink text-[11px] font-bold text-cream max-[860px]:grid">{ligne.rang}</span>
        <Vignette src={ligne.image} />
      </td>
      <td className={`${td} min-w-[200px] max-[860px]:min-w-0`}>
        <Link href={ligne.href} className="font-semibold leading-snug !text-ink !no-underline hover:!underline max-[860px]:text-sm">{ligne.nom}</Link>
        <span className="mt-0.5 hidden text-xs leading-snug text-ink-3 max-[860px]:block">{[ligne.premier, ligne.store ? `chez ${ligne.store}` : null].filter(Boolean).join(' · ')}</span>
      </td>
      <td className={`${td} max-w-[170px] max-[860px]:hidden`}>
        {ligne.premier ?? '—'}
        <span className="block text-[13px] text-ink-3">{[ligne.protein !== null ? `${pct(ligne.protein)} prot.` : null, ligne.fat !== null ? `${pct(ligne.fat)} MG` : null].filter(Boolean).join(' · ')}</span>
      </td>
      <td className={`${td} max-[860px]:col-start-2 max-[860px]:row-start-2 max-[860px]:self-center`}><Prix ligne={ligne} /></td>
      <td className={`${td} max-[860px]:col-start-3 max-[860px]:row-start-1 max-[860px]:justify-self-end`}><Note ligne={ligne} /></td>
      <td className={`${td} text-right max-[860px]:col-start-3 max-[860px]:row-start-2 max-[860px]:self-end`}>
        <Bouton ligne={ligne} />
        {ligne.store ? <span className="mt-1 block text-center text-xs text-ink-3 max-[860px]:hidden">{`chez ${ligne.store}`}</span> : null}
      </td>
    </tr>
  )
}
