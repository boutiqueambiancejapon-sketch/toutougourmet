import Image from 'next/image'

// @cdc V3 lot 3 — jamais de conseil médical : un doute sur un soin renvoie au vétérinaire.
export function VetNote({ name }: { name: string }) {
  return (
    <p className="m-0 flex items-center gap-3 rounded-card bg-cream-2 p-4 text-[15px] leading-relaxed text-ink-2">
      <Image src="/images/milo/milo-avatar.webp" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full" />
      <span>{`Un doute sur un vaccin, un produit ou une date ? Demande à ton vétérinaire : il connaît ${name}. Ici, on note seulement les dates que tu nous donnes.`}</span>
    </p>
  )
}
