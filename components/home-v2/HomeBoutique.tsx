import Link from 'next/link'
import { croquettesDe } from '@/components/boutique/BoutiquePage'
import { complementsTries } from '@/components/boutique/ComplementsPage'
import { BOUTIQUE_PATH, FACETTES } from '@/lib/boutique/facettes'
import { COMPLEMENTS_PATH } from '@/lib/boutique/complements'
import { ACCESSOIRES_PATH, RAYONS_ACCESSOIRES } from '@/lib/boutique/accessoires'
import { accessoiresDe } from '@/lib/server/accessoires'
import { SEGMENTS } from '@/lib/scanner/rankings'
import { HomeBoutiqueTabs } from './HomeBoutiqueTabs'

// @cdc accueil — « Trouve ses croquettes… » (préversion validée le 13/12/2026) : la page qui a le plus d'autorité renvoie
// vers les rayons de la boutique et les classements de pâtées et friandises. Nombres réels, recalculés chaque heure.

const FONDS = ['bg-amber-bg', 'bg-green-bg', 'bg-blue-bg', 'bg-rose-bg']
type Tuile = { href: string; label: string; detail: string }

function Tuiles({ tuiles }: { tuiles: Tuile[] }) {
  return (
    <ul role="list" className="m-0 mt-3 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4">
      {tuiles.map((t, i) => (
        <li key={t.href}>
          <Link href={t.href} className={`flex min-h-[5.25rem] flex-col justify-center gap-0.5 rounded-card px-4 py-3 !text-ink !no-underline hover:!underline ${FONDS[i % 4]}`}>
            <span className="font-semibold">{t.label}</span>
            <span className="text-[13px] text-ink-2">{t.detail}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

const seg = (slug: string, detail: string): Tuile => {
  const s = SEGMENTS.find((x) => x.slug === slug)
  return { href: s?.path ?? '/meilleures-croquettes', label: s?.label ?? slug, detail }
}

export async function HomeBoutique() {
  const tous = await croquettesDe(null)
  const facettes = await Promise.all(FACETTES.filter((f) => f.slug !== 'hypoallergeniques').map(async (f) => ({ f, n: (await croquettesDe(f)).length })))
  const complements = (await complementsTries()).length
  const accessoires = await Promise.all(RAYONS_ACCESSOIRES.map(async (r) => ({ r, n: (await accessoiresDe(r.slug)).length })))
  const croquettes: Tuile[] = [
    ...facettes.filter((x) => x.n >= 8).slice(0, 7).map(({ f, n }) => ({ href: `${BOUTIQUE_PATH}/${f.slug}`, label: f.label, detail: f.maxKg ? `moins de ${f.maxKg} €/kg` : `${n} recettes` })),
    { href: BOUTIQUE_PATH, label: 'Toutes les croquettes', detail: `${tous.length} recettes notées` },
  ]
  const onglets = [
    { id: 'croquettes', label: 'Croquettes', contenu: <Tuiles tuiles={croquettes} /> },
    { id: 'patees', label: 'Pâtées', contenu: <Tuiles tuiles={[seg('patees-chiot', 'classement'), seg('patees-senior', 'classement'), seg('patees-petit-chien', 'classement'), { ...seg('patees', 'classement'), label: 'Toutes les pâtées' }]} /> },
    { id: 'friandises', label: 'Friandises', contenu: <Tuiles tuiles={[seg('friandises-a-macher', 'classement'), seg('friandises-petit-chien', 'classement'), { ...seg('friandises', 'classement'), label: 'Toutes les friandises' }]} /> },
    { id: 'complements', label: 'Compléments', contenu: <Tuiles tuiles={[{ href: COMPLEMENTS_PATH, label: 'Compléments alimentaires', detail: `${complements} produits notés` }]} /> },
    { id: 'accessoires', label: 'Accessoires', contenu: <Tuiles tuiles={accessoires.filter((x) => x.n).map(({ r, n }) => ({ href: `${ACCESSOIRES_PATH}/${r.slug}`, label: r.label, detail: `${n} modèles` }))} /> },
  ]
  return (
    <section aria-labelledby="boutique" className="flex flex-col gap-1">
      <h2 id="boutique" className="m-0 mb-2 font-display text-2xl font-black text-ink">Trouve ses croquettes, ses friandises…</h2>
      <HomeBoutiqueTabs onglets={onglets} />
    </section>
  )
}
