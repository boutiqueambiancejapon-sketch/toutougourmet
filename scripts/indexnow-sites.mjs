// IndexNow pour les sites du serveur autres que Toutou Gourmet (14/12/2026, demande du propriétaire).
// Chaque jour : lit le plan du site de chaque domaine, garde les adresses nouvelles ou dont la date <lastmod> a changé
// depuis le dernier envoi, et les signale à IndexNow (Bing, Yandex, Seznam, Naver…). Toutou garde son propre script
// (scripts/indexnow.mjs). La clé est servie par Caddy sur chaque domaine (/<clé>.txt, extrait « sondes ») et lue dans
// ~/.config/toutou/indexnow-sites.key. État : ~/.local/state/indexnow/<domaine>.json (adresse → lastmod envoyé).
// Premier passage d'un domaine : tout le plan du site est envoyé une fois.
//   node scripts/indexnow-sites.mjs            envoie
//   node scripts/indexnow-sites.mjs --essai    affiche seulement ce qui serait envoyé
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'

const DOMAINES = [
  'quel-robot-tondeuse.com', 'meilleur-videoprojecteur.fr', 'quel-matelas-choisir.com', 'quelle-tv-choisir.be', 'welke-tv-kiezen.be',
  'ambiance-japon.com', 'miamiwithneko.com', 'nycwithneko.com', 'travel-to-belgium.com', 'trip-with-friends.com',
  '10minlanguages.com', 'klarolab.be', 'voyance-fiable.com',
]
const API = 'https://api.indexnow.org/IndexNow'
const LOT = 10_000
const essai = process.argv.includes('--essai')
const cle = readFileSync(`${homedir()}/.config/toutou/indexnow-sites.key`, 'utf8').trim()
const ETAT = `${homedir()}/.local/state/indexnow`
mkdirSync(ETAT, { recursive: true })

async function texte(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { 'user-agent': 'indexnow-sites (serveur)' } })
  if (!r.ok) throw new Error(`${url} : ${r.status}`)
  return r.text()
}

/** Adresses d'un plan du site, en suivant un éventuel index de plans (un niveau). */
async function plan(domaine) {
  const out = new Map()
  const lire = async (url, profondeur) => {
    const xml = await texte(url)
    if (/<sitemapindex/i.test(xml) && profondeur < 1) {
      for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) await lire(m[1], profondeur + 1)
      return
    }
    for (const bloc of xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
      const loc = /<loc>\s*([^<\s]+)\s*<\/loc>/i.exec(bloc[1])?.[1]
      const mod = /<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i.exec(bloc[1])?.[1] ?? ''
      if (loc) out.set(loc, mod)
    }
  }
  await lire(`https://${domaine}/sitemap.xml`, 0)
  return out
}

let erreurs = 0
for (const domaine of DOMAINES) {
  try {
    const fichier = `${ETAT}/${domaine}.json`
    const avant = existsSync(fichier) ? JSON.parse(readFileSync(fichier, 'utf8')) : {}
    const urls = await plan(domaine)
    // Le plan peut lister l'adresse avec un autre hôte (www) : IndexNow exige l'hôte de la clé.
    const hote = new URL([...urls.keys()][0] ?? `https://${domaine}/`).host
    const a = [...urls].filter(([u, m]) => new URL(u).host === hote && avant[u] !== m).map(([u]) => u)
    console.log(`${domaine} : ${urls.size} adresses, ${a.length} à signaler`)
    if (!a.length || essai) continue
    for (let i = 0; i < a.length; i += LOT) {
      const r = await fetch(API, {
        method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(60_000),
        body: JSON.stringify({ host: hote, key: cle, keyLocation: `https://${hote}/${cle}.txt`, urlList: a.slice(i, i + LOT) }),
      })
      console.log(`  réponse ${r.status}`)
      if (r.status >= 400) throw new Error(`IndexNow ${r.status}`)
    }
    writeFileSync(fichier, JSON.stringify(Object.fromEntries(urls)))
  } catch (e) {
    erreurs++
    console.error(`${domaine} : ${e.message}`)
  }
}
process.exit(erreurs ? 1 : 0)
