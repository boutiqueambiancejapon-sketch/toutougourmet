import Link from 'next/link'
import { Fragment } from 'react'
import { FaqItem, FaqList } from '@/components/article/Faq'
import type { RankingContent } from '@/data/ranking-content'
import { inlinePlain } from '@/lib/inline-links'
import { titleTypo } from '@/lib/title-typo'
import { frTypo } from '@/lib/utils'
import { Inline, RankingSources } from '@/components/scanner/rankings/RankingArticle'

// @cdc V3 classement — texte SEO coupé par des blocs visuels (jamais 3 paragraphes de suite sans bloc),
// une seule FAQ qui reprend la méthode, puis les sources (maquette validée le 19/12/2026).

const H2 = 'm-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-tight text-ink'
const METHODE = {
  q: 'Comment ce classement est-il calculé ?',
  a: "On lit la composition et l'analyse affichées sur les pages produit, et le barème du scanner donne une note sur 100. Une recette vendue en plusieurs tailles compte une fois, avec sa note la plus basse, et chaque marque montre ses 3 meilleures recettes. Le classement couvre les produits lus à ce jour, pas tout le marché, et les aliments vétérinaires n'y figurent pas. Le détail des critères est sur la page du [scanner](/scanner#methode).",
}
const CRITERES = ['Protéines', 'Matières grasses', 'Glucides', 'Calcium et phosphore', 'Cendres', 'Premier ingrédient', 'Part animale', 'Espèces nommées', 'Place des végétaux', 'Sucres ajoutés', 'Conservateurs', 'Colorants', 'Étiquette complète']

function BandeScanner() {
  return (
    <section className="flex flex-wrap items-center gap-3.5 rounded-[14px] bg-ink px-4.5 py-4 text-cream">
      <p className="m-0 min-w-[200px] flex-1 text-[15px] leading-snug text-cream/85">
        <b className="block text-[17px] text-cream">Ton paquet n’est pas dans la liste ?</b>
        Scanne son code-barres ou photographie l’étiquette : tu as sa note sur 100, critère par critère.
      </p>
      <Link href="/scanner" data-cta="classement-scanner" className="inline-flex items-center whitespace-nowrap rounded-pill bg-orange px-4 py-2 text-sm font-semibold !text-ink !no-underline hover:!underline">Scanner un paquet</Link>
    </section>
  )
}

function Section({ h2, paragraphs, criteres }: RankingContent['sections'][number] & { criteres: boolean }) {
  const note = criteres && /note sur 100|que mesure/i.test(h2)
  const [first, ...rest] = paragraphs
  return (
    <section className="flex flex-col gap-3">
      <h2 className={H2}>{titleTypo(h2)}</h2>
      {first ? <p className="m-0 max-w-[68ch] text-base leading-relaxed text-ink-2"><Inline text={first} /></p> : null}
      {note ? (
        <ul role="list" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {CRITERES.map((c) => <li key={c} className="whitespace-nowrap rounded-pill border border-line bg-paper px-2.5 py-1 text-[13px]">{c}</li>)}
        </ul>
      ) : null}
      {rest.map((p, i) => (
        <p key={p.slice(0, 40)} className={`m-0 max-w-[68ch] text-base leading-relaxed ${i === 0 && rest.length > 1 ? 'rounded-xl bg-cream-2 px-4 py-3 text-[15px] text-ink' : 'text-ink-2'}`}>
          <Inline text={p} />
        </p>
      ))}
    </section>
  )
}

export function ClassementTexte({ content, criteres }: { content?: RankingContent; criteres: boolean }) {
  const sections = content?.sections ?? []
  const faqs = [...(content?.faqs ?? []), METHODE]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: frTypo(f.q), acceptedAnswer: { '@type': 'Answer', text: frTypo(inlinePlain(f.a)) } })),
  }
  return (
    <>
      {sections.map((s, i) => (
        <Fragment key={s.h2}>
          <Section {...s} criteres={criteres} />
          {i === 1 || (sections.length < 2 && i === 0) ? <BandeScanner /> : null}
        </Fragment>
      ))}
      {sections.length === 0 ? <BandeScanner /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section aria-labelledby="t-faq" className="flex flex-col gap-2">
        <h2 id="t-faq" className={H2}>{titleTypo('Questions fréquentes')}</h2>
        <FaqList>
          {faqs.map((f) => (
            <FaqItem key={f.q} question={frTypo(f.q)}>
              <p className="m-0"><Inline text={f.a} /></p>
            </FaqItem>
          ))}
        </FaqList>
      </section>
      {content ? <RankingSources sources={content.sources} /> : null}
    </>
  )
}
