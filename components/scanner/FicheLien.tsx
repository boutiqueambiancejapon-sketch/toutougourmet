import Link from 'next/link'
import type { ComponentProps } from 'react'
import { ficheIndexeePath, parSlug } from '@/lib/scanner/fiches-indexees'
import { fichesIndexees } from '@/lib/server/fiches-indexees'

// @cdc seo — lien vers une fiche produit : adresse courte de la fiche indexée quand elle existe, sinon l'adresse longue.
// Évite le saut 308 que Googlebot faisait sur 22 liens internes (analyse des journaux du 22/12/2026). Une lecture par rendu.
export async function FicheLien({ slug, ...props }: { slug: string } & Omit<ComponentProps<typeof Link>, 'href'>) {
  const f = parSlug(await fichesIndexees(), slug)
  return <Link href={f ? ficheIndexeePath(f) : `/croquettes/${slug}`} {...props} />
}
