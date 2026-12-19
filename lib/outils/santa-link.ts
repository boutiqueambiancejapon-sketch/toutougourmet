// @cdc V3 lot 5 — tirage sans compte de /outils/secret-santa-chien : chaque maître reçoit un lien
// qui porte son tirage (encodé dans l'adresse, rien n'est enregistré chez nous).

export interface SantaTicket {
  /** Chien qui offre */
  g: string
  /** Chien qui reçoit */
  r: string
  /** Budget en euros */
  b: number
}

const toB64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const fromB64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))

export function encodeTicket(t: SantaTicket): string {
  return toB64(JSON.stringify(t))
}

export function decodeTicket(raw: string | null): SantaTicket | null {
  if (!raw || raw.length > 400) return null
  try {
    const t = JSON.parse(fromB64(raw)) as Partial<SantaTicket>
    if (typeof t.g !== 'string' || typeof t.r !== 'string' || typeof t.b !== 'number') return null
    return { g: t.g.slice(0, 30), r: t.r.slice(0, 30), b: Math.max(0, Math.min(500, Math.round(t.b))) }
  } catch {
    return null
  }
}
