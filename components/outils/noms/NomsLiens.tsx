import Link from 'next/link'
import { lettreDe, anneeCourante } from '@/lib/outils/lettre-annee'

// @cdc V3 SEO noms — maillage entre la page mère du générateur et ses pages filles.

export function nomsLiens() {
  const l = lettreDe(anneeCourante())
  return [
    { href: '/outils/noms-de-chien', label: 'Tous les noms de chien' },
    { href: `/outils/noms-de-chien/lettre-${l.toLowerCase()}`, label: `Noms en ${l} (lettre de l'année)` },
    { href: '/outils/noms-de-chien/lettre-de-l-annee', label: "Lettre de l'année : le tableau" },
    { href: '/outils/noms-de-chien/lettre-a', label: 'Noms en A' },
    { href: '/outils/noms-de-chien/lettre-b', label: 'Noms en B' },
    { href: '/outils/noms-de-chien/lettre-c', label: 'Noms en C' },
    { href: '/outils/noms-de-chien/femelle', label: 'Noms de chienne' },
    { href: '/outils/noms-de-chien/male', label: 'Noms de chien mâle' },
    { href: '/outils/noms-de-chien/style', label: 'Noms stylés, japonais, rigolos' },
  ]
}

export function NomsLiens({ actuel }: { actuel: string }) {
  const vus = new Set<string>()
  const liens = nomsLiens().filter((x) => x.href !== actuel && !vus.has(x.href) && vus.add(x.href))
  return (
    <section aria-labelledby="noms-liens" className="flex flex-col gap-3">
      <h2 id="noms-liens" className="m-0 font-display text-2xl font-black text-ink">Autres listes de noms</h2>
      <ul role="list" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {liens.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-pill border border-line bg-paper px-3.5 text-sm font-semibold text-ink hover:border-ink">{x.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
