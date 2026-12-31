// Snabbkoll på födelseåret.  Kör:  node scripts/test_born.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { FIRST_BORN, MILESTONES, lastBorn, olderText, parseBorn, relation } from '../src/born.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)
const last = lastBorn(events)

assert.equal(parseBorn('1975', events), 1975)
assert.equal(parseBorn(' 1975 ', events), 1975)
assert.equal(parseBorn(String(FIRST_BORN), events), FIRST_BORN)
assert.equal(parseBorn(String(last), events), last)
for (const text of ['', '   ', '197', '19750', 'abcd', '19,5', '1e10', '-975', String(FIRST_BORN - 1), String(last + 1)]) {
  assert.equal(parseBorn(text, events), null, `"${text}"`)
}
assert.ok(events.some((e) => e.year > last), 'något har hänt efter det sista tillåtna födelseåret')

assert.equal(relation(1974, 1975), '1 år innan du föddes')
assert.equal(relation(1975, 1975), 'året du föddes')
assert.equal(relation(1976, 1975), 'året du fyllde 1')

const years = MILESTONES.map((id) => events.find((e) => e.id === id)?.year)
assert.ok(years.every(Boolean), 'varje rättighet i panelen finns i events.json')
assert.deepEqual(years, years.toSorted((a, b) => a - b), 'panelen står i årsordning')

// Meningen ska stämma med listan under den: 1974 har två rättigheter samma år.
assert.deepEqual([1920, 1974, 1975, 2000].map((born) => olderText(events, born)), ['1 av de 6', '3 av de 6', '5 av de 6', 'Alla 6'].map((n) => `${n} rättigheterna i listan är äldre än du.`))

console.log('födelseåret: alla kontroller OK')
