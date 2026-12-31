// En egen HTML-sida per händelse, så att sökmotorer och länkförhandsvisningar
// får text att läsa: appen ritar allt med JavaScript och index.html är tom.
//
// Körs efter bygget (`npm run build:gh`) och skriver dist/h/{id}/index.html
// samt dist/sitemap.xml ur events.json. Inget paket, ingen React: sidorna är
// ren HTML med samma färger som 404-sidan, och länkar in i tidslinjen via
// händelsens direktlänk (#id).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dateText, todayFor } from '../src/today.js'

// Sajtens publika adress. Sidorna hamnar bara på GitHub Pages, så adressen
// står här och inte i Vites base.
export const SITE = 'https://buildapp.se/tidslinje/'
const LINK_LABEL = { podcast: 'Podcast', video: 'Video', wiki: 'Läs mer' }
// Samma policy som public/404.html, plus bilder från https eftersom
// datamodellen tillåter en extern adress i `image`.
const CSP = "default-src 'self'; script-src https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; style-src 'unsafe-inline'; img-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'none'"

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
export const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ESC[c])

const absolute = (image) => (image.startsWith('http') ? image : SITE + image)

// Bredd och höjd ur filhuvudet, så att webbläsaren reserverar bildens plats och
// texten inte hoppar när den laddats. En extern bild har ingen fil att läsa.
// shortcut: läser bara förlustkomprimerad WebP (VP8), det enda download-images.py skriver.
export function sizeAttrs(image) {
  if (image.startsWith('http')) return ''
  const file = readFileSync(new URL(`../public/${image}`, import.meta.url))
  if (file.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`${image}: inte förlustkomprimerad WebP`)
  return ` width="${file.readUInt16LE(26) & 0x3fff}" height="${file.readUInt16LE(28) & 0x3fff}"`
}

export const pageUrl = (event) => `${SITE}h/${event.id}/`

export function page(event) {
  const title = `${event.title} (${event.year})`
  const image = event.image ? absolute(event.image) : null
  const credit = event.imageCredit
  const today = todayFor(event.id)
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(title)} | Arbetarrörelsens tidslinje</title>
<meta name="description" content="${esc(event.short)}">
<link rel="canonical" href="${pageUrl(event)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Arbetarrörelsens tidslinje">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(event.short)}">
<meta property="og:url" content="${pageUrl(event)}">
<meta property="og:image" content="${esc(image ?? SITE + 'og.png')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/tidslinje/favicon.svg">
<link rel="apple-touch-icon" href="/tidslinje/apple-touch-icon.png">
<style>
@font-face{font-family:Archivo;font-weight:100 900;font-display:swap;src:url(/tidslinje/fonts/archivo-latin.woff2) format('woff2')}
body{margin:0;background:#EFEBE4;color:#1A1A1A;font-family:Archivo,system-ui,sans-serif;line-height:1.6}
main{max-width:36rem;margin:0 auto;padding:1.5rem 1rem 3rem;overflow-wrap:anywhere}
a{color:#B0342B;text-underline-offset:.2em}
.idag{background:#EFEBE4;border-radius:.5rem;padding:.75rem 1rem;margin-top:1.25rem}
.idag h2{margin:0}
.idag p{margin:.25rem 0 0}
.idag .datum{margin:0;font-size:.875rem}
nav a,li a,.idag a,.till,footer a{display:inline-flex;align-items:center;min-height:44px}
article{background:#fff;border-radius:.5rem;overflow:hidden;margin-top:1rem}
figure{margin:0}
img{display:block;width:100%;height:auto}
figcaption{padding:.5rem 1.5rem 0;font-size:.875rem;color:rgba(26,26,26,.7)}
figcaption a{color:inherit}
.text{padding:1.5rem}
.year{margin:0;color:#B0342B;font-size:1.5rem;font-weight:800;line-height:1.2}
h1{font-weight:800;font-size:1.75rem;line-height:1.2;margin:.25rem 0 1rem}
h2{font-size:1rem;margin:1.5rem 0 0}
ul{margin:0;padding-left:1.2rem}
.till{margin-top:1rem;font-weight:600}
footer{margin-top:1.5rem;font-size:.875rem}
</style>
</head>
<body>
<main>
  <nav><a href="/tidslinje/">Arbetarrörelsens tidslinje</a></nav>
  <article>${image ? `
    <figure>
      <img src="${esc(image)}" alt="${esc(credit?.caption || event.title)}"${sizeAttrs(event.image)}>${credit ? `
      <figcaption>${credit.caption ? `${esc(credit.caption)}. ` : ''}<a href="${esc(credit.source)}">${esc(credit.by)}</a></figcaption>` : ''}
    </figure>` : ''}
    <div class="text">
      <p class="year">${event.year}</p>
      <h1>${esc(event.title)}</h1>
      <p>${esc(event.long)}</p>${today ? `
      <div class="idag">
        <h2>I dag</h2>
        <p>${esc(today.long)}</p>
        <a href="${esc(today.url)}">${esc(today.law)}</a>
        <p class="datum">Kontrollerat ${dateText(today.checked)}</p>
      </div>` : ''}${event.links?.length ? `
      <h2>Källor och fördjupning</h2>
      <ul>${event.links.map((link) => `
        <li><a href="${esc(link.url)}">${LINK_LABEL[link.type] ?? esc(link.type)}: ${esc(new URL(link.url).hostname.replace(/^www\./, ''))}</a></li>`).join('')}
      </ul>` : ''}
      <a class="till" href="/tidslinje/#${event.id}">Se händelsen i tidslinjen</a>
    </div>
  </article>
  <footer><a href="/tidslinje/integritet.html">Integritetspolicy</a></footer>
</main>
</body>
</html>
`
}

export function sitemap(events) {
  const urls = [SITE, ...events.map(pageUrl)]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${esc(url)}</loc></url>`).join('\n')}
</urlset>
`
}

// Körd som skript: skriv filerna. Importerad (test_prerender.js): gör inget.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = new URL('../', import.meta.url)
  const events = JSON.parse(readFileSync(new URL('src/data/events.json', root), 'utf-8'))
  // Kastar om dist saknas: sidorna ska läggas i ett färdigt bygge, inte skapa ett eget.
  readFileSync(new URL('dist/index.html', root))
  for (const event of events) {
    const dir = new URL(`dist/h/${event.id}/`, root)
    mkdirSync(dir, { recursive: true })
    writeFileSync(new URL('index.html', dir), page(event))
  }
  writeFileSync(new URL('dist/sitemap.xml', root), sitemap(events))
  console.log(`prerender: ${events.length} händelsesidor och sitemap.xml skrivna till dist/`)
}
