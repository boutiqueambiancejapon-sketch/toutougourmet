import Image from 'next/image'
import { euros } from '@/lib/scanner/prix'
import { toGo } from '@/lib/go'
import { badges, contenance, titreCourt } from '@/lib/boutique/criteres-accessoire'
import type { Accessoire } from '@/lib/server/accessoires'
import { photoProduit } from '@/lib/image-produit'

// @cdc boutique — carte d'un accessoire Amazon : photo, marque, titre court, critères lus dans la fiche Amazon, prix
// Amazon de moins de 24 heures avec son heure, bouton Amazon. Pas de note : ce n'est pas un aliment.

const heure = (iso: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', hour: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(iso))

export function AccessoireCarte({ a, tag, rayon }: { a: Accessoire; tag: string; rayon?: string }) {
  const c = contenance(a.titre)
  const taille = [c.litres ? `${String(c.litres).replace('.', ',')} L` : null, c.kilos ? `${String(c.kilos).replace('.', ',')} kg` : null].filter(Boolean).join(' · ')
  return (
    <li data-rayon={rayon} className="flex flex-col overflow-hidden rounded-card border border-line bg-paper">
      <div className="grid aspect-[5/4] place-items-center bg-white">
        {a.image ? <Image src={photoProduit(a.image).src} alt="" width={260} height={260} unoptimized className="h-[82%] w-[70%] object-contain" /> : null}
      </div>
      <div className="flex grow flex-col gap-1 border-t border-line px-3.5 pt-3 pb-3.5">
        <span className="text-[13px] text-ink-3">{a.marque ?? 'Amazon'}{taille ? ` · ${taille}` : ''}</span>
        <h3 className="m-0 text-[16px] font-semibold leading-snug text-ink">{titreCourt(a.titre, a.marque)}</h3>
        <ul role="list" className="m-0 mt-1 flex list-none flex-wrap gap-1.5 p-0">
          {badges(a.titre, a.caracteristiques).map((b) => <li key={b} className="rounded-pill bg-cream-2 px-2 py-0.5 text-xs font-semibold text-ink-2">{b}</li>)}
        </ul>
        <div className="mt-2 border-t border-line pt-2.5">
          {a.prix !== null ? (
            <>
              <span className="font-display text-2xl font-black text-ink">{euros(a.prix)}</span>
              <p className="m-0 text-[13px] text-ink-3">{`sur Amazon, relevé le ${heure(a.releve)}`}</p>
            </>
          ) : <p className="m-0 text-[15px] text-ink">Prix du jour sur Amazon</p>}
        </div>
        <a href={toGo(`https://www.amazon.fr/dp/${a.asin}?tag=${tag}`)} rel="sponsored nofollow noopener" target="_blank" data-cta="boutique-accessoire" className="mt-auto block whitespace-nowrap rounded-control bg-orange px-3 py-2.5 text-center font-bold !text-ink !no-underline shadow-[3px_3px_0_var(--ink)] hover:!underline">
          Voir sur Amazon
        </a>
      </div>
    </li>
  )
}
