import Link from 'next/link'
import { IconChevron, IconDog } from '@/components/icons'

// @cdc tableau de bord — accès depuis l'onglet Conversions à l'écran « Usage du compte ».

export function UsageLink() {
  return (
    <Link
      href="/tableau-de-bord/conversions/usage-compte"
      className="mt-4 flex min-h-12 items-center gap-3 rounded-card border border-line bg-paper px-4 py-3 text-ink no-underline hover:border-line-2"
    >
      <IconDog className="size-5 text-orange-ink" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">Usage du compte</span>
        <span className="block text-xs text-ink-2">Comptes, chiens, pesées, rappels santé, anniversaires et carnet, semaine par semaine</span>
      </span>
      <IconChevron className="size-4 text-ink-2" />
    </Link>
  )
}
