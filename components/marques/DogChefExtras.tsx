import { DOGCHEF_EXTRAS } from '@/data/dogchef-extras'

// @cdc marques — liste des extras Dog Chef sur la page mère (20/12/2026) : composition seule, sans note ni promesse.
export function DogChefExtras() {
  const familles = ['Friandise', 'À mâcher', 'Complément'] as const
  return (
    <section aria-labelledby="dc-extras" className="flex flex-col gap-3">
      <h2 id="dc-extras" className="m-0 font-display text-2xl font-black text-ink md:text-3xl">Quelles friandises et quels compléments vend Dog Chef ?</h2>
      <p className="m-0 max-w-prose text-[16px] text-ink-2">
        En plus des repas, Dog Chef vend des friandises, des produits à mâcher et des compléments, à ajouter à sa commande. La marque ne publie ni leurs constituants analytiques ni leur prix hors compte client : on ne les note donc pas sur 100. Voici leur composition, telle qu’elle figure sur le site de Dog Chef.
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {familles.map((f) => (
          <div key={f} className="flex min-w-0 flex-col gap-2 rounded-card border border-line bg-paper p-4">
            <h3 className="m-0 text-[17px] font-bold text-ink">{f === 'Friandise' ? 'Friandises' : f === 'Complément' ? 'Compléments' : 'À mâcher'}</h3>
            <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
              {DOGCHEF_EXTRAS.filter((x) => x.famille === f).map((x) => (
                <li key={x.nom} className="flex flex-col text-[15px]">
                  <span className="font-semibold text-ink">{x.nom}</span>
                  <span className="text-ink-2">{x.compo}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="m-0 text-sm text-ink-3">Un complément ne remplace pas l’avis de ton vétérinaire, surtout pour un chiot ou un chien malade.</p>
    </section>
  )
}
