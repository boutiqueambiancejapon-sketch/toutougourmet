import { A4_POINTS, type PdfLink } from '@/lib/scanner/pdf'

// @cdc V3 lot 5 — PDF de plusieurs pages A4, chacune une image JPEG pleine page (guide du mois).
// Même principe que lib/scanner/pdf.ts (une page), écrit sans dépendance. Fonction pure.

export interface JpegPage {
  jpeg: Uint8Array
  width: number
  height: number
  links?: PdfLink[]
}

const encoder = new TextEncoder()
const num = (n: number) => String(Math.round(n * 100) / 100)

function utf16Hex(text: string): string {
  let hex = 'FEFF'
  for (let i = 0; i < text.length; i++) hex += text.charCodeAt(i).toString(16).padStart(4, '0').toUpperCase()
  return `<${hex}>`
}

function literal(text: string): string {
  return `(${text.replace(/[^\x20-\x7e]/g, encodeURIComponent).replace(/([\\()])/g, '\\$1')})`
}

export function jpegPagesToPdf(pages: JpegPage[], title?: string): Uint8Array<ArrayBuffer> {
  const { width: W, height: H } = A4_POINTS
  const objects: (string | Uint8Array)[][] = [[], [], [`<< /Producer (Toutou Gourmet)${title ? ` /Title ${utf16Hex(title)}` : ''} >>`]]
  const add = (parts: (string | Uint8Array)[]) => objects.push(parts) // renvoie le numéro (1-based) de l'objet
  const kids: number[] = []
  for (const p of pages) {
    const pageId = objects.length + 1
    objects.push([]) // la page, remplie quand les numéros de ses objets sont connus
    const imgId = add([
      `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`,
      p.jpeg,
      '\nendstream',
    ])
    const content = `q ${num(W)} 0 0 ${num(H)} 0 0 cm /Im0 Do Q\n`
    const contentId = add([`<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream`])
    const annots = (p.links ?? []).map((l) => {
      const x1 = l.x * W
      const y1 = (1 - l.y - l.height) * H
      const rect = [x1, y1, x1 + l.width * W, y1 + l.height * H].map(num).join(' ')
      return add([`<< /Type /Annot /Subtype /Link /Rect [${rect}] /Border [0 0 0] /A << /S /URI /URI ${literal(l.url)} >> >>`])
    })
    objects[pageId - 1] = [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(W)} ${num(H)}] /Resources << /XObject << /Im0 ${imgId} 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ${contentId} 0 R${
        annots.length ? ` /Annots [${annots.map((id) => `${id} 0 R`).join(' ')}]` : ''
      } >>`,
    ]
    kids.push(pageId)
  }
  objects[0] = ['<< /Type /Catalog /Pages 2 0 R >>']
  objects[1] = [`<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`]

  const chunks: Uint8Array[] = []
  let offset = 0
  const push = (part: string | Uint8Array) => {
    const bytes = typeof part === 'string' ? encoder.encode(part) : part
    chunks.push(bytes)
    offset += bytes.length
  }
  push('%PDF-1.4\n')
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]))
  const offsets: number[] = []
  objects.forEach((parts, i) => {
    offsets.push(offset)
    push(`${i + 1} 0 obj\n`)
    parts.forEach(push)
    push('\nendobj\n')
  })
  const xref = offset
  push(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`)
  offsets.forEach((o) => push(`${String(o).padStart(10, '0')} 00000 n \n`))
  push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  const out = new Uint8Array(offset)
  let at = 0
  for (const c of chunks) {
    out.set(c, at)
    at += c.length
  }
  return out
}
