// @cdc lot 6 — « Quelle est une bonne note ? » : les 4 tranches réelles de bandFor (lib/scanner/score.ts), en tuiles
// (maquette scanner-boutique.html#scanner). Le détail de chaque tranche reste dans « Comment on calcule la note ».

const TRANCHES = [
  { range: '75 à 100', text: 'Viande ou poisson nommé en tête, pas de sucre ni de colorant.', cls: 'bg-green-bg' },
  { range: '55 à 74', text: 'Base animale correcte avec un ou deux défauts.', cls: 'bg-blue-bg' },
  { range: '35 à 54', text: 'Céréale ou « viandes et sous-produits » en tête.', cls: 'bg-amber-bg' },
  { range: '0 à 34', text: 'Peu de viande identifiable, sucres ou colorants.', cls: 'bg-rose-bg' },
]

export function ScoreBands() {
  return (
    <section aria-labelledby="bonne-note" className="flex flex-col">
      <h2 id="bonne-note" className="m-0 mb-1.5 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">Quelle est une bonne note pour des croquettes&nbsp;?</h2>
      <p className="m-0 mb-3.5 text-[15px] text-ink-3">75 ou plus : très bonne composition. Une note se compare dans son type : une pâtée face aux pâtées, une friandise face aux friandises.</p>
      <ul role="list" className="m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4">
        {TRANCHES.map((t) => (
          <li key={t.range} className={`rounded-box p-3 text-sm text-ink-2 ${t.cls}`}>
            <b className="block font-display text-[19px] font-black text-ink">{t.range}</b>
            {t.text}
          </li>
        ))}
      </ul>
    </section>
  )
}
