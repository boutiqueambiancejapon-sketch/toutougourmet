// @cdc V3 lot 2 — cascade du scanner montrée sur /scanner (maquette scanner-boutique.html#scanner) : un paquet inconnu
// finit par une note, jamais par un écran vide. Rendu serveur, ordre réel de app/api/scanner/code/route.ts.

function etages(count: number | null) {
  const base = count ? `${count.toLocaleString('fr-FR')} aliments déjà notés` : 'Plus de 2 000 aliments déjà notés'
  return [
    { titre: 'Notre base', texte: `${base} : la note s’affiche tout de suite.` },
    { titre: 'Catalogue Maxi Zoo', texte: 'Composition et prix du jour de leur fiche produit.' },
    { titre: 'Open Pet Food Facts', texte: 'La base ouverte remplie par ses contributeurs, quand la fiche donne la composition.' },
    { titre: 'Amazon', texte: 'Le nom exact du paquet, retrouvé par son code-barres, pour préremplir la photo.' },
    { titre: 'Photo de l’étiquette', texte: 'Une IA recopie l’étiquette, notre barème calcule la note. Le produit entre dans la base.' },
  ]
}

export function ScanCascade({ count }: { count: number | null }) {
  const list = etages(count)
  return (
    <section aria-labelledby="cascade" className="flex flex-col">
      <h2 id="cascade" className="m-0 mb-1.5 font-display text-[clamp(21px,2.3vw,25px)] font-black leading-tight text-ink">Que se passe-t-il si le paquet est inconnu&nbsp;?</h2>
      <p className="m-0 mb-3.5 text-[15px] text-ink-3">On cherche dans cinq sources, l’une après l’autre. Tu ne vois que le résultat.</p>
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 md:grid-cols-5">
        {list.map((e, i) => {
          const fin = i === list.length - 1
          return (
            <li
              key={e.titre}
              className={`cascade-etage relative grid grid-cols-[28px_1fr] gap-x-3 rounded-box border p-3 text-sm text-ink-2 md:block md:px-3 md:pt-3.5 ${fin ? 'border-green bg-green-bg' : 'border-line bg-paper'} ${fin ? '' : 'after:absolute after:bottom-[-11px] after:left-[25px] after:h-3 after:w-0.5 after:bg-line-2 md:after:bottom-auto md:after:left-auto md:after:right-[-11px] md:after:top-[27px] md:after:h-0.5 md:after:w-3'}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span aria-hidden="true" className={`row-span-2 grid size-7 place-items-center rounded-full font-display text-sm font-black ${fin ? 'bg-green-ink text-paper' : 'bg-cream-2 text-ink'}`}>{i + 1}</span>
              <b className="mt-[3px] block text-[15px] text-ink md:mt-2 md:mb-0.5">{e.titre}</b>
              <span className="block">{e.texte}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
