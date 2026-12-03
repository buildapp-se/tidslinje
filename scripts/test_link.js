// Snabbkoll på direktlänkarna.  Kör:  node scripts/test_link.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { eventFromHash, eventUrl } from '../src/link.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)

// Varje händelse går att länka till och hittas igen ur sin egen länk.
for (const e of events) {
  const url = eventUrl('https://buildapp.se/tidslinje/', e.id)
  assert.equal(url, `https://buildapp.se/tidslinje/#${e.id}`)
  assert.equal(eventFromHash(events, new URL(url).hash), e)
}
assert.equal(new Set(events.map((e) => e.id)).size, events.length, 'två händelser med samma id får samma länk')

// Ingen hash, okänd hash och trasig kodning ger tidslinjen, inget fel.
for (const hash of ['', '#', '#finns-inte', '#1898', '#%E0%A4%A', '1898-lo']) assert.equal(eventFromHash(events, hash), null)

// Länken byter ut en gammal hash och tar inte med sökord.
assert.equal(eventUrl('https://buildapp.se/tidslinje/?utm=x#1898-lo', '1909-storstrejken'), 'https://buildapp.se/tidslinje/#1909-storstrejken')
assert.equal(eventUrl('http://localhost:9000/', 'a'), 'http://localhost:9000/#a')

console.log('länkarna: alla kontroller OK')
