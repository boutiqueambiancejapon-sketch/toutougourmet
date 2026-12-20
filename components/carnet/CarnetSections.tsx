import Image from 'next/image'
import Link from 'next/link'
import { COMPARATIF, ETAPES, FONCTIONS } from './carnet-data'

// @cdc V3 — sections serveur de /carnet-de-sante-chien : écran du compte, fonctions, écrans détaillés, comparatif,
// étapes. Les captures viennent de la maquette du compte (notes de maquette retirées) : elles portent la mention
// « exemple », et les fonctions pas encore ouvertes la pastille « Bientôt ».

export function Bientot() {
  return <span className="ml-2 inline-block rounded-pill bg-ink px-2 py-0.5 align-middle font-body text-xs font-semibold text-cream">Bientôt</span>
}

export function Ecran({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <figure className="m-0 overflow-hidden rounded-[18px] border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_var(--ink)]">
      <div aria-hidden="true" className="flex gap-1.5 border-b border-line bg-cream-2 px-3 py-2">
        <i className="size-2.5 rounded-full bg-line" /><i className="size-2.5 rounded-full bg-line" /><i className="size-2.5 rounded-full bg-line" />
      </div>
      <Image src={src} alt={alt} width={1280} height={820} priority={priority} sizes="(max-width: 1024px) 100vw, 620px" className="block h-auto w-full" />
    </figure>
  )
}

export function Fonctions() {
  return (
    <section id="fonctions" aria-labelledby="fonctions-titre" className="flex scroll-mt-24 flex-col gap-6">
      <div className="grid gap-3 md:grid-cols-[1.3fr_1fr] md:items-end">
        <h2 id="fonctions-titre" className="m-0 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-black leading-tight text-ink">Que fait le compte pour ton chien ?</h2>
        <p className="m-0 text-ink-2">Chaque outil marche sans compte. Le compte retient tout pour lui et te le ressort au bon moment.</p>
      </div>
      <ul role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {FONCTIONS.map((f) => (
          <li key={f.titre} className={`tg-tuile flex flex-col gap-3 rounded-[20px] p-5 ${f.fond}`}>
            <h3 className="m-0 font-display text-xl font-black text-ink">{f.titre}{f.bientot ? <Bientot /> : null}</h3>
            <p className="m-0 text-[15px] text-ink-2">{f.texte}</p>
            <p className="m-0 flex items-baseline justify-between gap-3 rounded-box bg-paper px-3 py-2.5 text-sm text-ink">
              <span>{f.exemple[0]}</span>
              <b className="font-display text-lg font-black">{f.exemple[1]}</b>
            </p>
            {f.lien ? <Link href={f.lien.href} className="mt-auto text-sm font-semibold text-orange-ink">{`${f.lien.label} →`}</Link> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function EcranDetail({ titre, texte, points, src, alt, inverse = false, bientot = false }: { titre: string; texte: string; points: string[]; src: string; alt: string; inverse?: boolean; bientot?: boolean }) {
  return (
    <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={inverse ? 'lg:order-2' : ''}><Ecran src={src} alt={alt} /></div>
      <div className="flex flex-col gap-3">
        <h2 className="m-0 font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-black leading-[1.05] text-ink">{titre}{bientot ? <Bientot /> : null}</h2>
        <p className="m-0 text-lg leading-relaxed text-ink-2">{texte}</p>
        <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
          {points.map((p) => (
            <li key={p} className="relative pl-6 text-ink before:absolute before:top-2 before:left-0 before:size-2.5 before:rounded-[3px] before:bg-orange before:content-['']">{p}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const cellule = (v: string) => (v === 'non' ? 'text-ink-3' : v === 'bientôt' ? 'text-amber-ink' : 'font-semibold text-green-ink')

export function Comparatif() {
  return (
    <section aria-labelledby="comparatif" className="flex flex-col gap-4">
      <h2 id="comparatif" className="m-0 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-black text-ink">Avec ou sans compte, que peux-tu faire ?</h2>
      <div className="overflow-x-auto rounded-[18px] border-[1.5px] border-ink bg-paper">
        <table className="w-full min-w-[520px] border-collapse text-[15px]">
          <thead>
            <tr className="bg-cream-2 text-left">
              <th scope="col" className="px-4 py-3 font-semibold">Fonction</th>
              <th scope="col" className="w-32 px-4 py-3 text-center font-semibold">Sans compte</th>
              <th scope="col" className="w-36 bg-orange px-4 py-3 text-center font-semibold">Avec compte</th>
            </tr>
          </thead>
          <tbody>
            {COMPARATIF.map((r) => (
              <tr key={r.action} className="border-t border-line">
                <th scope="row" className="px-4 py-3 text-left font-normal">{r.action}</th>
                <td className={`px-4 py-3 text-center ${cellule(r.sans)}`}>{r.sans}</td>
                <td className={`px-4 py-3 text-center ${cellule(r.avec)}`}>{r.avec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function Etapes() {
  return (
    <section aria-labelledby="etapes" className="flex flex-col gap-5">
      <h2 id="etapes" className="m-0 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-black text-ink">Comment créer le carnet de ton chien ?</h2>
      <ol role="list" className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
        {ETAPES.map((e, i) => (
          <li key={e.titre} className="border-t-[3px] border-ink pt-4">
            <span className="font-display text-4xl font-black text-orange">{i + 1}</span>
            <h3 className="m-0 mt-1 font-display text-lg font-black text-ink">{e.titre}</h3>
            <p className="m-0 mt-1 text-[15px] text-ink-2">{e.texte}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
