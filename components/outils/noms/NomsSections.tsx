import type { Section } from '@/lib/outils/noms-pages'

// @cdc V3 SEO noms — texte des pages filles en blocs (jamais trois paragraphes de suite sans repère visuel).

export function NomsSections({ sections }: { sections: Section[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {sections.map((s) => (
        <section key={s.h2} className="flex flex-col gap-2 rounded-card border border-line bg-paper p-4 md:p-5">
          <h2 className="m-0 font-display text-xl font-black leading-tight text-ink">{s.h2}</h2>
          {s.p.map((t) => <p key={t} className="m-0 text-ink-2">{t}</p>)}
        </section>
      ))}
    </div>
  )
}
