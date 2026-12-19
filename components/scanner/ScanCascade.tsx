// @cdc V3 lot 2 — cascade du scanner montrée sur /scanner (maquette scanner-boutique.html#scanner) : un paquet inconnu
// finit par une note, jamais par un écran vide. Rendu serveur, ordre réel de app/api/scanner/code/route.ts.

const ETAGES = [
  { titre: 'Notre base', texte: 'Plus de 2 000 aliments déjà notés : la note s’affiche tout de suite.' },
  { titre: 'Catalogue Maxi Zoo', texte: 'Composition et prix du jour lus sur leur fiche produit, notés par notre barème.' },
  { titre: 'Open Pet Food Facts', texte: 'La base ouverte remplie par ses contributeurs, quand la fiche donne la composition.' },
  { titre: 'Amazon', texte: 'Le nom exact du paquet, retrouvé par son code-barres, pour préremplir la photo.' },
  { titre: 'Photo de l’étiquette', texte: 'Une IA recopie l’étiquette, notre barème calcule la note. Le produit entre dans la base.' },
]

export function ScanCascade() {
  return (
    <section aria-labelledby="cascade" className="flex flex-col gap-3">
      <h2 id="cascade" className="m-0 font-display text-2xl font-black text-ink">Que se passe-t-il si le paquet est inconnu&nbsp;?</h2>
      <p className="m-0 text-base leading-relaxed text-ink-2">On cherche dans cinq sources, l’une après l’autre. Tu ne vois que le résultat.</p>
      <ol role="list" className="m-0 grid list-none gap-2 p-0 sm:grid-cols-5">
        {ETAGES.map((e, i) => (
          <li key={e.titre} className="cascade-etage flex gap-3 rounded-box border border-line bg-paper p-3 sm:flex-col" style={{ animationDelay: `${i * 80}ms` }}>
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-orange font-display font-black text-ink">{i + 1}</span>
            <span className="flex flex-col gap-1">
              <span className="font-semibold text-ink">{e.titre}</span>
              <span className="text-sm leading-relaxed text-ink-2">{e.texte}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
