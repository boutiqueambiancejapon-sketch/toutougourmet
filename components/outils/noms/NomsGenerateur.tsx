'use client'

import Link from 'next/link'
import { useMemo, useState, useSyncExternalStore } from 'react'
import { CARNET_PATH } from '@/components/rail/rail-links'
import { LIBELLE_SEXE, NOMS, RACES_NOMS, STYLES, initiale, type Nom } from '@/lib/outils/noms'
import { NomsFiltres, type Filtres } from './NomsFiltres'

// @cdc V3 lot 4 — générateur de noms (maquette public.html#noms) : marche sans compte. Le cœur garde un nom en favori
// sur cet appareil (localStorage) ; au premier clic, on propose le compte gratuit (page du carnet).

const PAGE = 48
const CLE = 'tg-noms-favoris'
const ecoute = (cb: () => void) => { window.addEventListener('storage', cb); window.addEventListener(CLE, cb); return () => { window.removeEventListener('storage', cb); window.removeEventListener(CLE, cb) } }
const lire = () => { try { return localStorage.getItem(CLE) ?? '[]' } catch { return '[]' } }
function parse(v: string): string[] { try { const a = JSON.parse(v); return Array.isArray(a) ? a.filter((x) => typeof x === 'string') : [] } catch { return [] } }
const DEPART: Filtres = { sexe: 't', style: 'tous', race: '', lof: false, lettre: null }
const label = (s: Nom['style']) => STYLES.find((x) => x.id === s)?.label ?? s

/** Mélange déterministe : rendu serveur et navigateur identiques tant qu'on n'a pas cliqué sur « Mélanger ». */
function melange<T>(l: T[], graine: number): T[] {
  if (!graine) return l
  const a = [...l]
  let x = graine
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280
    const j = Math.floor((x / 233280) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** `depart` : filtres déjà posés par une page fille (lettre, sexe, style). Le rendu serveur montre déjà cette liste. */
export function NomsGenerateur({ depart }: { depart?: Partial<Filtres> }) {
  const [f, setF] = useState<Filtres>({ ...DEPART, ...depart })
  const [graine, setGraine] = useState(0)
  const [n, setN] = useState(PAGE)
  const brut = useSyncExternalStore(ecoute, lire, () => '[]')
  const favoris = useMemo(() => parse(brut), [brut])
  const [toast, setToast] = useState<'non' | 'ouvert' | 'ferme'>('non')
  const style = f.race ? RACES_NOMS.find((r) => r.id === f.race)?.style : f.style === 'tous' ? undefined : f.style
  const liste = useMemo(() => melange(NOMS.filter((x) =>
    (f.sexe === 't' || x.sexe === f.sexe || x.sexe === 'x') &&
    (!style || x.style === style) &&
    (!f.lof || !f.lettre || initiale(x.nom) === f.lettre)), graine), [f, style, graine])
  const set = (nf: Filtres) => { setF(nf); setN(PAGE) }
  const coeur = (nom: string) => {
    const l = favoris.includes(nom) ? favoris.filter((x) => x !== nom) : [...favoris, nom]
    try { localStorage.setItem(CLE, JSON.stringify(l)); window.dispatchEvent(new Event(CLE)) } catch {}
    if (toast === 'non') setToast('ouvert')
  }

  return (
    <div className="flex flex-col gap-4">
      <NomsFiltres f={f} set={set} />
      <div className="flex items-center justify-between gap-3">
        <b aria-live="polite" className="text-ink">{`${liste.length} idée${liste.length > 1 ? 's' : ''}`}</b>
        <button type="button" onClick={() => setGraine(Date.now() % 233280 || 1)} className="min-h-10 whitespace-nowrap rounded-control border border-ink bg-paper px-3.5 text-sm font-semibold text-ink">Mélanger la liste</button>
      </div>
      {liste.length === 0 ? (
        <p className="m-0 rounded-card border border-dashed border-line-2 bg-paper p-5 text-center text-ink-2">Aucun nom avec cette lettre dans ce style. Choisis « Tous » dans les styles pour en voir plus.</p>
      ) : (
        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-3">
          {liste.slice(0, n).map((x) => {
            const fav = favoris.includes(x.nom)
            return (
              <li key={x.nom} className="flex items-start justify-between gap-2 rounded-card border border-line bg-paper px-3.5 py-3">
                <span className="min-w-0">
                  <b className="block font-display text-xl font-black leading-tight text-ink">{x.nom}</b>
                  <span className="text-[13px] text-ink-3">{[label(x.style), x.sens, LIBELLE_SEXE[x.sexe]].filter(Boolean).join(' · ')}</span>
                </span>
                <button type="button" aria-pressed={fav} aria-label={`Garder ${x.nom} en favori`} onClick={() => coeur(x.nom)} className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${fav ? 'border-rose-ink bg-rose text-rose-ink' : 'border-line text-ink-2 hover:border-ink'}`}>
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {liste.length > n ? (
        <button type="button" onClick={() => setN(n + PAGE)} className="min-h-11 self-center whitespace-nowrap rounded-control border-2 border-ink bg-paper px-5 font-semibold text-ink">{`Voir ${Math.min(PAGE, liste.length - n)} noms de plus`}</button>
      ) : null}
      {toast === 'ouvert' ? (
        <div role="status" className="fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-[34rem] flex-col gap-3 rounded-card bg-ink p-4 text-paper shadow-[0_8px_24px_rgb(0_0_0/0.25)] sm:flex-row sm:items-center lg:bottom-6">
          <span className="flex-1 text-[15px]">Tes favoris restent sur cet appareil. Le profil gratuit de ton chien garde sa ration, ses pesées et ses aliments notés.</span>
          <div className="flex gap-2">
            <Link href={CARNET_PATH} data-cta="noms-favori" className="inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-control bg-orange px-4 font-semibold !text-ink !no-underline">Créer mon compte</Link>
            <button type="button" onClick={() => setToast('ferme')} className="min-h-11 whitespace-nowrap rounded-control border border-paper/40 px-3 font-semibold text-paper">Plus tard</button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
