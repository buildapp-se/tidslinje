// Snabbkoll på "I dag"-raderna.  Kör:  node scripts/test_today.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dateText, todayFor } from '../src/today.js'

const read = (name) => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`, import.meta.url), 'utf-8'))
const ids = read('events').map((e) => e.id)
const today = read('today')

function check(entries) {
  const seen = new Set()
  for (const entry of entries) {
    const name = entry.events?.[0]
    assert.ok(entry.events?.length, 'en rad utan händelse')
    for (const id of entry.events) {
      assert.ok(ids.includes(id), `${id} finns inte i events.json`)
      assert.ok(!seen.has(id), `${id} har två rader`)
      seen.add(id)
    }
    for (const field of ['short', 'long', 'law', 'sfs', 'url', 'checked']) assert.ok(entry[field]?.trim(), `${name}: ${field} saknas`)
    assert.ok(entry.quotes?.length && entry.quotes.every((q) => q.trim()), `${name}: inget citat för npm run check:laws`)
    assert.ok(entry.url.startsWith('https://www.riksdagen.se/') && entry.url.endsWith(`_sfs-${entry.sfs}/`), `${name}: adressen hör inte till ${entry.sfs}`)
    assert.match(entry.checked, /^\d{4}-\d{2}-\d{2}$/, name)
    const date = new Date(`${entry.checked}T00:00:00Z`)
    assert.ok(!Number.isNaN(date.getTime()) && date.toISOString().startsWith(entry.checked), `${name}: ${entry.checked} är inget datum`)
    // Vad lagen säger, aldrig råd till besökaren.
    assert.ok(!/—|\bdu\b|gäller alla/i.test(entry.short + entry.long), `${name}: tankstreck eller råd`)
  }
}

check(today)

// Kontrollen ska själv fälla trasiga data.
const broken = (change) => [{ ...today[0], ...change }, ...today.slice(1)]
for (const change of [
  { events: ['1900-finns-inte'] },
  { events: today[1].events },
  { events: [] },
  { short: '' },
  { quotes: [] },
  { url: 'https://lagen.nu/1995:584' },
  { sfs: '1977-480' },
  { checked: '2026-02-30' },
  { checked: '30 december 2026' },
  { long: 'Du har rätt till ledighet.' },
]) assert.throws(() => check(broken(change)), assert.AssertionError, JSON.stringify(change))

assert.equal(todayFor('1938-semesterlagen'), todayFor('1994-2dagar'), 'semestern skrivs en gång')
assert.equal(todayFor('1898-lo'), undefined)
assert.equal(dateText('2026-12-30'), '30 december 2026')
assert.equal(dateText('2027-01-05'), '5 januari 2027')

console.log(`"I dag": alla kontroller OK (${today.flatMap((e) => e.events).length} händelser)`)
