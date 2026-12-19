import Link from 'next/link'
import { IconAlert, IconChevron, IconSearch } from '@/components/icons'
import { FoodSearch } from '@/components/tools/FoodSearch'
import type { FoodVerdict } from '@/lib/food-verdicts'
import { displayBrand, displayName } from '@/lib/scanner/rankings'
import type { RankedRecipe } from '@/lib/server/rankings'
import { titleTypo } from '@/lib/title-typo'

// @cdc V3 accueil — panneaux « Scanner » et « Peut-il manger ? » de la boîte à outils (rendus serveur).
// Exemple du scanner : un vrai produit noté de la base, note moyenne pour montrer les deux côtés. Aucun chiffre inventé.

const H = 'm-0 font-display text-[1.6rem] font-black leading-tight text-ink'

export function ScannerPane({ list }: { list: RankedRecipe[] }) {
  const ex = list.find((r) => r.noun === 'croquettes' && r.score >= 62 && r.score <= 74 && r.protein !== null && r.ingredients[0])
  return (
    <div className="flex flex-col gap-3">
      <h2 className={H}>Ses croquettes sont-elles bonnes ?</h2>
      <p className="m-0 text-ink-2">{`Prends en photo le code-barres ou la composition : une note sur 100, critère par critère. ${list.length.toLocaleString('fr-FR')} recettes déjà notées.`}</p>
      {ex ? (
        <Link href={ex.href} className="flex items-center gap-3 rounded-box border border-line bg-cream p-3 !text-ink !no-underline hover:!underline">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-amber-bg font-display text-xl font-black text-amber-ink">{ex.score}</span>
          <span className="flex flex-col">
            <b>{`${displayBrand(ex.brand)} ${displayName(ex.name)}`}</b>
            <span className="text-sm text-ink-2">{`1er ingrédient : ${ex.ingredients[0].replace(/\s*\(.*$/, '').toLowerCase()}`}</span>
          </span>
        </Link>
      ) : null}
      <Link href="/scanner" data-cta="home-scanner" className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-control bg-ink px-4 font-semibold !text-cream !no-underline hover:!underline">
        Scanner un paquet
      </Link>
    </div>
  )
}

const LIENS = [
  { href: '/chien/urgences', Icon: IconAlert, titre: 'Il a avalé quelque chose de bizarre ?', sous: 'Les gestes à faire tout de suite, et quand appeler le véto' },
  { href: '/chien/marque', Icon: IconSearch, titre: 'Quelle marque choisir ?', sous: 'On a lu les étiquettes et comparé les prix au kilo' },
]

export function MangerPane({ foods, foodCount }: { foods: FoodVerdict[]; foodCount: number }) {
  const entries = foods.map(({ label, href, verdict }) => ({ label, href, verdict }))
  return (
    <div className="flex flex-col gap-3">
      <h2 className={H}>{titleTypo('Mon chien peut-il manger… ?')}</h2>
      <p className="m-0 text-ink-2">{`Tape l’aliment qu’il vient de chiper. ${foodCount} aliments ont déjà leur verdict.`}</p>
      <FoodSearch foods={entries} />
      <ul role="list" className="m-0 mt-3 flex list-none flex-col border-t border-line p-0">
        {LIENS.map(({ href, Icon, titre, sous }) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="group flex items-center gap-3 py-3 text-ink no-underline">
              <Icon className="size-8 shrink-0" />
              <span className="flex grow flex-col">
                <span className="font-semibold leading-snug group-hover:underline">{titre}</span>
                <span className="text-sm text-ink-2">{sous}</span>
              </span>
              <IconChevron className="size-5 text-ink-2" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
