import { BIRTHDAY_CAKE } from '@/lib/compte/anniversaire'

// @cdc V3 lot 5 — recette du gâteau d'anniversaire (maquette compte.html#anniversaire, bloc « Recette du mois »).
export function BirthdayRecipe({ dogName }: { dogName: string }) {
  return (
    <section aria-labelledby="gateau-t" className="flex min-w-0 flex-col gap-3 rounded-card border border-line bg-paper p-4 md:p-6">
      <h2 id="gateau-t" className="m-0 font-display text-xl font-black leading-tight text-ink">
        {BIRTHDAY_CAKE.title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
        <div className="hidden aspect-[3/4] place-items-center rounded-box bg-ink p-3 text-center font-display text-[15px] font-black leading-tight text-cream sm:grid">Recette du mois</div>
        <div className="min-w-0 text-[15px] text-ink-2">
          <p className="m-0">{BIRTHDAY_CAKE.lead.replace('le chien', dogName)}</p>
          <ul className="my-2 flex flex-col gap-1 pl-5">
            {BIRTHDAY_CAKE.ingredients.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="m-0">{BIRTHDAY_CAKE.steps}</p>
        </div>
      </div>
    </section>
  )
}
