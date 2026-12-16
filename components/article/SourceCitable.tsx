import type { ReactNode } from 'react'
import { SourceCitableActions } from './SourceCitableActions'
import { absoluteUrl, datasetJsonLd, formatDateFr, jsonLdString } from '@/lib/source-citable'

// @cdc seo-geo — bloc « source citable » (propriétaire, 16/12/2026) : un tableau ou un graphique
// rendu côté serveur, la date de relevé tirée des données, trois boutons (copier, intégrer, citer)
// et un JSON-LD Dataset sous licence CC BY 4.0. Seuls les boutons tournent dans le navigateur.
// Usage MDX :
// <SourceCitable id="prix-kilo" title="…" description="…" path="/chien/…/…" updated="2026-12-16">
//   | Marque | Note | €/kg | … (tableau Markdown) ou <svg role="img" aria-label="…">…</svg>
// </SourceCitable>

interface SourceCitableProps {
  /** Identifiant unique dans la page (lettres, chiffres, tirets). */
  id: string
  /** Titre du jeu de données, repris dans la citation et le JSON-LD. */
  title: string
  /** Une phrase : ce que mesurent les données et d'où elles viennent. */
  description: string
  /** Adresse de la page (relative ou absolue). */
  path: string
  /** Date du relevé (AAAA-MM-JJ), tirée des données, jamais la date du jour. */
  updated: string
  children: ReactNode
}

export function SourceCitable({ id, title, description, path, updated, children }: SourceCitableProps) {
  const url = absoluteUrl(path)
  const contentId = `source-${id}`
  const ld = datasetJsonLd({ title, description, url, updated })

  return (
    <figure className="my-8 rounded-card border border-line bg-paper p-4 md:p-5" aria-labelledby={`${contentId}-titre`}>
      <figcaption id={`${contentId}-titre`} className="v2 font-display text-lg font-bold leading-snug text-balance text-ink">
        {title}
      </figcaption>
      <div id={contentId} className="mt-3 [&_svg]:h-auto [&_svg]:max-w-full">
        {children}
      </div>
      <p className="v2 mt-3 text-sm text-ink-2">
        Données relevées le <time dateTime={updated.slice(0, 10)}>{formatDateFr(updated)}</time> · Source : Toutou Gourmet ·
        réutilisation libre avec lien (CC BY 4.0)
      </p>
      <SourceCitableActions contentId={contentId} title={title} url={url} updated={updated} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(ld) }} />
    </figure>
  )
}
