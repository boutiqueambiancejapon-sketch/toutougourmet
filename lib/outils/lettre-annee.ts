// @cdc V3 SEO noms — lettre de l'année du LOF (France). Le cycle compte 20 lettres : K, Q, W, X, Y et Z sont sautées.
// Repère vérifié : A pour 2025, B pour 2026, C pour 2027. Jamais d'année en dur dans les textes : tout se calcule ici.

export const CYCLE = 'ABCDEFGHIJLMNOPRSTUV'
const REPERE = 2025 // année de la lettre A

export const lettreDe = (annee: number) => CYCLE[(((annee - REPERE) % 20) + 20) % 20]

/** Année la plus proche de `autour` qui porte cette lettre (à égalité, l'année à venir). */
export function anneeDe(lettre: string, autour: number): number {
  const i = CYCLE.indexOf(lettre)
  if (i < 0) return autour
  const base = REPERE + i
  const k = Math.round((autour - base) / 20)
  return base + 20 * k
}

/** Années autour de `autour`, avec leur lettre, pour le tableau. */
export const tableAnnees = (autour: number, avant = 6, apres = 6) =>
  Array.from({ length: avant + apres + 1 }, (_, i) => autour - avant + i).map((annee) => ({ annee, lettre: lettreDe(annee) }))

export const anneeCourante = () => new Date().getFullYear()
