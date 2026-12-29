import { FormNotice } from '../fields'
import { CARE_PROMPT_DAYS, KIND_LABEL, careToPrompt, daysBetween, type ReminderRow } from '@/lib/compte/rappels'
import { addCareReminderAction } from '@/app/(fr)/compte/rappels-actions'
import { CarePrompt } from './CarePrompt'

// @cdc V3 lot 3 — accueil du chien : juste après sa création (?nouveau=1) et pendant 7 jours, propose
// le rappel du vaccin, puis celui de l'antiparasitaire, tant qu'aucun rappel de ce type n'existe.
// « Plus tard » passe au soin suivant pour cette visite ; ?soins=plus-tard masque le bloc.

type Query = Record<string, string | string[] | undefined>

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export function CareSlot({ dogId, reminders, createdAt, today, query }: { dogId: string; reminders: ReminderRow[]; createdAt: Date; today: string; query: Query }) {
  const saved = one(query.rappel)
  const notice = saved === 'vaccin' || saved === 'antiparasitaire' ? <FormNotice tone="info">{`Rappel « ${KIND_LABEL[saved]} » enregistré : tu reçois un e-mail la veille.`}</FormNotice> : null
  const fresh = Boolean(query.nouveau) || daysBetween(createdAt.toISOString().slice(0, 10), today) <= CARE_PROMPT_DAYS
  const skipped = (one(query.passe) ?? '').split(',')
  const kind = fresh && one(query.soins) !== 'plus-tard' ? careToPrompt(reminders, skipped) : null
  if (!kind) return notice
  const base = `/compte/chien/${dogId}`
  const laterHref = kind === 'vaccin' && careToPrompt(reminders, ['vaccin']) ? `${base}?nouveau=1&passe=vaccin#soins` : `${base}?soins=plus-tard`
  return (
    <>
      {notice}
      <CarePrompt key={kind} kind={kind} action={addCareReminderAction.bind(null, dogId, kind)} laterHref={laterHref} min={today} />
    </>
  )
}
