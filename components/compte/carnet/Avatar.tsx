// @cdc V3 lot 3 — pastille ronde à l'initiale d'un membre du carnet. La couleur suit le prénom,
// pour qu'une même personne garde la même pastille sur toutes les cartes.

const TONES = ['bg-amber-bg text-amber-ink', 'bg-blue-bg text-blue-ink', 'bg-rose-bg text-rose-ink', 'bg-green-bg text-green-ink', 'bg-cream-2 text-ink-2']

export function toneOf(name: string): string {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return TONES[h % TONES.length]
}

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'size-9 text-[15px]' : 'size-11 text-lg'
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center rounded-full font-display font-black ${dim} ${toneOf(name)}`}>
      {name.slice(0, 1).toUpperCase()}
    </span>
  )
}
