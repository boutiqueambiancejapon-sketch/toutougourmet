'use client'

import { useState } from 'react'
import { citation, embedCode, escapeHtml, sourceLine, sourceLineHtml } from '@/lib/source-citable'

// @cdc seo-geo — boutons du bloc « source citable ». Le contenu copié est lu dans le DOM rendu par le
// serveur : un seul endroit pour les données. Si le navigateur refuse la copie, un message prend le relais.

type Action = 'table' | 'embed' | 'cite'
type Status = { action: Action; ok: boolean } | null

interface Props {
  contentId: string
  title: string
  url: string
  updated: string
}

function tableText(table: HTMLTableElement): string {
  return Array.from(table.rows)
    .map((row) => Array.from(row.cells).map((c) => (c.textContent ?? '').trim()).join('\t'))
    .join('\n')
}

/** Tableau nettoyé (sans classes ni styles) ou image du graphique (SVG en data URI, avec alt). */
function contentFor(root: HTMLElement, title: string): { html: string; text: string } {
  const table = root.querySelector('table')
  if (table) {
    const clone = table.cloneNode(true) as HTMLTableElement
    clone.querySelectorAll('*').forEach((el) => { el.removeAttribute('class'); el.removeAttribute('style'); el.removeAttribute('role') })
    clone.removeAttribute('class')
    return { html: clone.outerHTML, text: tableText(table) }
  }
  const svg = root.querySelector('svg')
  if (svg) {
    const alt = svg.getAttribute('aria-label') ?? title
    const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`
    return { html: `<img src="${src}" alt="${escapeHtml(alt)}" width="640" loading="lazy">`, text: alt }
  }
  return { html: `<p>${escapeHtml(root.innerText)}</p>`, text: root.innerText }
}

async function write(html: string, text: string): Promise<void> {
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) {
    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([text], { type: 'text/plain' }),
      }),
    ])
    return
  }
  await navigator.clipboard.writeText(text)
}

const LABELS: Record<Action, string> = { table: 'Copier le tableau', embed: 'Intégrer', cite: 'Citer' }

export function SourceCitableActions({ contentId, title, url, updated }: Props) {
  const [status, setStatus] = useState<Status>(null)

  async function run(action: Action) {
    const root = document.getElementById(contentId)
    if (!root) return
    const { html, text } = contentFor(root, title)
    try {
      if (action === 'table') {
        await write(`${html}\n${sourceLineHtml(url)}`, `${text}\n\n${sourceLine(url)}`)
      } else if (action === 'embed') {
        await navigator.clipboard.writeText(embedCode(html, title, url))
      } else {
        await navigator.clipboard.writeText(citation(title, url, updated))
      }
      setStatus({ action, ok: true })
    } catch {
      setStatus({ action, ok: false })
    }
  }

  return (
    <div className="v2 mt-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(LABELS) as Action[]).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => void run(a)}
            className="min-h-11 whitespace-nowrap rounded-control border border-ink px-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-2 motion-reduce:transition-none"
          >
            {status?.action === a && status.ok ? 'Copié ✓' : LABELS[a]}
          </button>
        ))}
      </div>
      <p role="status" className="mt-2 text-sm text-ink-2 empty:hidden">
        {status && !status.ok ? 'Copie refusée par le navigateur : sélectionne le contenu à la main.' : ''}
      </p>
    </div>
  )
}
