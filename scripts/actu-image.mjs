#!/usr/bin/env node
// @cdc actualites — UNE image Discover pour une actualité : 16:9, 1200 × 675, < 150 Ko, DA du site
// (prompt système figé de docs/prompts/gemini-image-system.md, via scripts/generate-images.mjs).
// Accord du propriétaire (02/12/2026) : une image générée par actualité, 3 par jour au plus (plafond tenu ici).
// Usage : node scripts/actu-image.mjs <slug> --subject "…" --composition "…" [--tone amber|green|blue|rose] [--decorations "a,b"]
import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const args = process.argv.slice(2)
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d }
const slug = args[0]
const subject = opt('subject'), composition = opt('composition', 'Close, warm, full-bleed scene; subject centred so it survives a 16:9 crop.')
if (!/^[a-z0-9-]+$/.test(slug ?? '') || !subject) { console.error('Usage : actu-image.mjs <slug> --subject "…" [--composition "…"] [--tone …]'); process.exit(2) }

const LOG = path.join(homedir(), '.config/toutou/actu-images.log'), CAP = 3
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' })
const used = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter((l) => l.startsWith(today)).length : 0
if (used >= CAP) { console.error(`Plafond atteint : ${used} images d'actualité aujourd'hui (max ${CAP}).`); process.exit(3) }

const tmp = mkdtempSync(path.join(tmpdir(), 'actu-img-'))
const jobs = path.join(tmp, 'jobs.json')
writeFileSync(jobs, JSON.stringify([{ slot: slug, subject, composition, decorations: (opt('decorations', '') || '').split(',').filter(Boolean), tone: opt('tone', 'amber'), ratio: '16:9' }]))
execFileSync('node', [path.join(path.dirname(new URL(import.meta.url).pathname), 'generate-images.mjs'), jobs, '--out', tmp], { stdio: 'inherit' })
appendFileSync(LOG, `${today}\t${slug}\n`)
const src = readdirSync(tmp).find((f) => f.endsWith('.webp'))
if (!src) { console.error('Aucune image reçue.'); process.exit(1) }
const out = path.join(process.cwd(), 'public/images/actualites', `${slug}.webp`)
let q = 84, buf
do { buf = await sharp(path.join(tmp, src)).resize(1200, 675, { fit: 'cover' }).webp({ quality: q }).toBuffer(); q -= 6 } while (buf.length > 150_000 && q > 40)
mkdirSync(path.dirname(out), { recursive: true })
writeFileSync(out, buf)
console.log(`✓ public/images/actualites/${slug}.webp (${Math.round(buf.length / 1024)} Ko)`)
