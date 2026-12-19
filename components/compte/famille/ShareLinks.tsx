import { mailHref, waHref } from '@/lib/compte/famille'

// @cdc V3 lot 3 — envoi d'un lien d'invitation : WhatsApp, e-mail, ou copie de l'adresse.
export function ShareLinks({ text, subject, url }: { text: string; subject: string; url: string }) {
  const btn = 'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-control px-4 text-[15px] font-semibold no-underline hover:underline'
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <a href={waHref(text)} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-ink text-paper`}>
          Envoyer sur WhatsApp
        </a>
        <a href={mailHref(subject, text)} className={`${btn} border-2 border-ink bg-paper text-ink`}>
          Envoyer par e-mail
        </a>
      </div>
      <input readOnly value={url} aria-label="Adresse du lien" className="h-11 w-full min-w-0 rounded-control border border-line-2 bg-cream-2 px-3 text-sm text-ink-2" />
    </div>
  )
}
