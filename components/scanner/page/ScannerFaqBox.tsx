import type { ReactNode } from 'react'
import type { FaqEntry } from '@/components/outils/ToolPage'

// @cdc V3 — une seule FAQ sur /scanner (propriétaire, 19/12/2026), au style de la maquette : une boîte, une ligne par
// question. Les premières questions restent visibles, les autres sous « Voir les autres questions ». Rendu serveur.

const SHOWN = 5

function Row({ item, extra }: { item: FaqEntry; extra?: ReactNode }) {
  return (
    <details className="group/q border-t border-line first:border-t-0">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-[18px] py-3.5 font-bold text-ink [&::-webkit-details-marker]:hidden">
        <h3 className="m-0 text-base font-bold">{item.question}</h3>
        <span aria-hidden="true" className="text-xl font-bold leading-none text-orange-ink transition-transform group-open/q:rotate-45">+</span>
      </summary>
      <div className="flex flex-col gap-3 px-[18px] pb-4 text-[15px] leading-relaxed text-ink-2">
        <p className="m-0">{item.answer}</p>
        {extra}
      </div>
    </details>
  )
}

export function ScannerFaqBox({ faq, extras = {} }: { faq: FaqEntry[]; extras?: Record<string, ReactNode> }) {
  const first = faq.slice(0, SHOWN)
  const rest = faq.slice(SHOWN)
  return (
    <section aria-labelledby="faq" className="flex flex-col">
      <h2 id="faq" className="m-0 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">Questions fréquentes sur le scanner de croquettes</h2>
      <div className="mt-3.5 overflow-hidden rounded-card border border-line bg-paper">
        {first.map((item) => <Row key={item.question} item={item} extra={extras[item.question]} />)}
        {rest.length ? (
          <details className="group/plus border-t border-line">
            <summary className="flex min-h-12 cursor-pointer list-none items-center px-[18px] py-3 text-[15px] font-semibold text-orange-ink underline underline-offset-2 group-open/plus:hidden [&::-webkit-details-marker]:hidden">
              {`Voir les ${rest.length} autres questions`}
            </summary>
            <div>
              {rest.map((item) => <Row key={item.question} item={item} extra={extras[item.question]} />)}
            </div>
          </details>
        ) : null}
      </div>
    </section>
  )
}
