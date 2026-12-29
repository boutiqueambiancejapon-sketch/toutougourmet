import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { dashboardAllowed } from '@/lib/dashboard/guard'
import { parsePeriod } from '@/lib/dashboard/period'
import { READ_FAILED } from '@/lib/dashboard/tab-page'
import { getAccountUsage } from '@/lib/server/dashboard-account-usage'
import { DashboardShell } from '@/components/dashboard/DashboardShell'
import { UsageTools, UsageTotals, UsageWeeks } from '@/components/dashboard/account-usage/UsageParts'

// @cdc tableau de bord — usage des outils du compte, sous-page de l'onglet Conversions (demande du
// propriétaire, 29/12/2026). Identifiants revérifiés ici (guard.ts), jamais indexée, jamais en cache.

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: 'Usage du compte — Tableau de bord' },
  robots: { index: false, follow: false, nocache: true },
}

export default async function AccountUsagePage() {
  if (!(await dashboardAllowed())) notFound()
  const { value, ok } = await getAccountUsage()
  return (
    <DashboardShell
      period={parsePeriod(undefined).key}
      current="conversions"
      noPeriod
      title="Usage du compte"
      intro="Quels outils du compte servent vraiment ? Comptes de test exclus (adresses avec cetani, toutou-gourmet, test ou example). Une pesée compte si elle suit la création du chien."
      notice={ok ? null : READ_FAILED}
    >
      <p className="m-0 mt-3 text-sm">
        <Link href="/tableau-de-bord/conversions" className="text-ink-2 underline underline-offset-2">
          Retour à l’onglet Conversions
        </Link>
      </p>
      <UsageTotals totals={value.totals} />
      <div className="mt-4 grid items-start gap-4">
        <UsageTools usage={value} />
        <UsageWeeks weeks={value.weeks} />
      </div>
    </DashboardShell>
  )
}
