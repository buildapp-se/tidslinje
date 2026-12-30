// Snabbkoll på händelsesidorna.  Kör:  node scripts/test_prerender.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dateText, todayFor } from '../src/today.js'
import { SITE, esc, page, pageUrl, sitemap } from './prerender.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)

// Varje händelse får en sida med sin text, sina källor, sin bildkredit, en
// egen kanonisk adress och en länk in i tidslinjen.
for (const e of events) {
  const html = page(e)
  assert.ok(html.includes(`<h1>${esc(e.title)}</h1>`), e.id)
  assert.ok(html.includes(`<title>${esc(e.title)} (${e.year}) | Arbetarrörelsens tidslinje</title>`), e.id)
  assert.ok(html.includes(`<p>${esc(e.long)}</p>`), e.id)
  assert.ok(html.includes(`<meta name="description" content="${esc(e.short)}">`), e.id)
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}h/${e.id}/">`), e.id)
  assert.ok(html.includes(`href="/tidslinje/#${e.id}"`), e.id)
  // Sidan mäts av Cloudflares beacon, så integritetspolicyn ska gå att nå.
  assert.ok(html.includes('<a href="/tidslinje/integritet.html">Integritetspolicy</a>'), e.id)
  // Lagkorten säger vad som gäller i dag, med lagen som länk; andra sidor har inget block.
  const today = todayFor(e.id)
  assert.equal(html.includes('class="idag"'), Boolean(today), e.id)
  if (today) for (const part of [`<p>${esc(today.long)}</p>`, `<a href="${today.url}">${today.law}</a>`, `Kontrollerat ${dateText(today.checked)}<`]) assert.ok(html.includes(part), `${e.id}: ${part}`)
  for (const link of e.links) assert.ok(html.includes(`href="${esc(link.url)}"`), `${e.id}: ${link.url}`)
  if (e.image) {
    assert.ok(html.includes(`<meta property="og:image" content="${SITE}${e.image}">`), e.id)
    // Utan mått hoppar texten ner när bilden laddats.
    assert.match(html, /<img [^>]* width="[1-9]\d+" height="[1-9]\d+">/, e.id)
    assert.ok(html.includes(`<a href="${esc(e.imageCredit.source)}">${esc(e.imageCredit.by)}</a>`), `${e.id}: bild utan kredit`)
  } else {
    assert.ok(html.includes(`<meta property="og:image" content="${SITE}og.png">`), e.id)
    assert.ok(!html.includes('<img'), e.id)
  }
  // Inget ur datafilen får bli egen HTML: enda taggarna är mallens.
  assert.ok(!/<(?!\/?(?:!doctype|html|head|meta|title|link|style|body|main|nav|footer|a|article|figure|img|figcaption|div|p|h1|h2|ul|li)\b)/i.test(html), e.id)
}

// Text ur datafilen kodas, även i attribut.
const odd = { ...events[0], id: 'x', title: 'A & <b>"B"</b>', short: 'säger "hej" <script>', long: '1 < 2 & 3 > 2', image: undefined, imageCredit: undefined }
const html = page(odd)
assert.ok(html.includes('<h1>A &amp; &lt;b&gt;&quot;B&quot;&lt;/b&gt;</h1>'))
assert.ok(html.includes('content="säger &quot;hej&quot; &lt;script&gt;"'))
assert.ok(html.includes('<p>1 &lt; 2 &amp; 3 &gt; 2</p>'))
assert.ok(!html.includes('<script'))
// En extern bild används som den är.
assert.ok(page({ ...events[0], image: 'https://exempel.se/b.jpg' }).includes('<img src="https://exempel.se/b.jpg"'))

// Sitemap: startsidan plus en adress per händelse, inga dubbletter.
const locs = [...sitemap(events).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
assert.deepEqual(locs, [SITE, ...events.map(pageUrl)])
assert.equal(new Set(locs).size, events.length + 1)

console.log('händelsesidorna: alla kontroller OK')
