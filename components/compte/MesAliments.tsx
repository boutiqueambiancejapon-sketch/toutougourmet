import Link from 'next/link'
import { IconChevron } from '@/components/icons'
import { ScoreBadge } from '@/components/scanner/ScoreBadge'
import type { Favori } from '@/lib/server/favoris'
import { BOUTIQUE_PATH } from '@/lib/boutique/facettes'
import { btnOutline } from './espace/ui'
import { AlerteSwitch } from './AlerteSwitch'

// @cdc compte — « Mes aliments » (propriétaire, 20/12/2026) : chaque aliment mène à sa fiche (prix du jour, marchands),
// avec un interrupteur « Alerte prix » ; liste vide : direction la boutique.

export function MesAliments({ favoris, alertes }: { favoris: Favori[]; alertes: Set<string> }) {
  if (!favoris.length) {
    return (
      <>
        <p className="m-0 text-base leading-relaxed text-ink-2">Garde ici les croquettes, pâtées et friandises de ton chien : touche « Ajouter à mes aliments » sur une fiche ou après un scan. Tu pourras suivre leur prix et être prévenu quand il baisse.</p>
        <Link href={BOUTIQUE_PATH} className={`${btnOutline} self-start whitespace-nowrap`}>Voir la boutique</Link>
      </>
    )
  }
  return (
    <>
      <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
        {favoris.map((f) => {
          const nom = [f.brand, f.product].filter(Boolean).join(' · ') || 'Produit sans nom lisible'
          return (
            <li key={f.slug} className="m-0 flex flex-col gap-1 rounded-box border border-line bg-paper p-3 sm:flex-row sm:items-center sm:gap-3">
              <Link href={`/croquettes/${f.slug}`} className="group flex min-h-11 min-w-0 grow items-center gap-3 text-ink no-underline">
                <ScoreBadge score={f.score} />
                <span className="flex min-w-0 grow flex-col">
                  <span className="truncate font-semibold group-hover:underline">{nom}</span>
                  <span className="text-sm text-ink-2">Prix du jour et marchands</span>
                </span>
                <IconChevron className="size-4 shrink-0 text-ink-2" />
              </Link>
              <AlerteSwitch slug={f.slug} actif={alertes.has(f.id)} nom={nom} />
            </li>
          )
        })}
      </ul>
      <Link href={BOUTIQUE_PATH} className="self-start whitespace-nowrap text-[15px] font-semibold text-orange-ink underline underline-offset-2">Comparer avec la boutique</Link>
    </>
  )
}
