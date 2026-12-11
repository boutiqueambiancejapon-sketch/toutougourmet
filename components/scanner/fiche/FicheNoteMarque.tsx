import { FICHE_NOTES } from '@/data/fiche-notes'
import { titleTypo } from '@/lib/title-typo'
import { frTypo } from '@/lib/utils'

// @cdc lot 6 — encadrés écrits à la main sous une fiche (data/fiche-notes.ts) : promesses de la marque en
// allégations, tailles et prix relevés sur la page officielle, consignes de sécurité. Rendu serveur.

export function FicheNoteMarque({ slug }: { slug: string }) {
  const note = FICHE_NOTES[slug]
  if (!note) return null
  return (
    <>
      {note.sections.map((s) => (
        <section
          key={s.id}
          aria-labelledby={`note-${s.id}`}
          className={s.securite ? 'flex flex-col gap-3 rounded-card bg-rose-bg p-4' : 'flex flex-col gap-3'}
        >
          <h2 id={`note-${s.id}`} className={`m-0 font-display font-black ${s.securite ? 'text-xl text-rose-ink' : 'text-2xl text-ink'}`}>
            {titleTypo(s.titre)}
          </h2>
          {s.texte ? <p className="m-0 text-base leading-relaxed text-ink-2">{frTypo(s.texte)}</p> : null}
          {s.points ? (
            <ul role="list" className="m-0 flex list-none flex-col gap-2 p-0">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-base leading-relaxed text-ink-2">
                  <span aria-hidden="true" className={`mt-2.5 size-2 shrink-0 rounded-full ${s.securite ? 'bg-rose-ink' : 'bg-ink'}`} />
                  <span>{frTypo(p)}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {s.apres ? <p className="m-0 text-base leading-relaxed text-ink-2">{frTypo(s.apres)}</p> : null}
        </section>
      ))}
      <p className="m-0 -mt-5 text-sm text-ink-3">{frTypo(`Source : ${note.source.label}, relevée le ${note.source.releve}.`)}</p>
    </>
  )
}
