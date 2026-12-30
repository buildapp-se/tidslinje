// Snabbkoll på förbunden och deras märken.  Kör:  node scripts/test_unions.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { GROUPS, origin, placeMarks } from '../src/unions.js'

const read = (name) => JSON.parse(readFileSync(fileURLToPath(new URL(`../src/data/${name}.json`, import.meta.url)), 'utf-8'))
const events = read('events').sort((a, b) => a.year - b.year)
const unions = read('unions')

assert.equal(new Set(unions.map((u) => u.id)).size, unions.length, 'varje id finns en gång')
for (const u of unions) {
  assert.ok(u.name && GROUPS.includes(u.group), `${u.id}: namn och centralorganisation`)
  const years = u.steps.map((s) => s.year)
  assert.ok(years.every((y, i) => Number.isInteger(y) && (i === 0 || y > years[i - 1])), `${u.id}: stegen i årsordning`)
  const formed = u.steps.find((s) => s.year === u.formed)
  assert.ok(formed?.label, `${u.id}: året det bildades är ett steg med märke`)
  assert.ok(u.steps.every((s) => s.text), `${u.id}: varje steg har text`)
  assert.ok(!/—|ditt förbund/i.test(JSON.stringify(u)), `${u.id}: inget tankstreck, inget "ditt förbund"`)
  for (const id of u.events) assert.ok(events.some((e) => e.id === id), `${u.id}: händelsen ${id} finns inte`)
  assert.ok(u.sources.length > 0 && u.sources.every((s) => s.label && s.url.startsWith('https://')), `${u.id}: källa med https`)
}
assert.deepEqual(unions.map((u) => u.group), GROUPS.flatMap((g) => unions.filter((u) => u.group === g).map(() => g)), 'förbunden står gruppvis')

const get = (id) => unions.find((u) => u.id === id)
assert.equal(origin(get('if-metall')), 'Bildades 2006. Rötterna går tillbaka till 1888.')
assert.equal(origin(get('pappers')), 'Bildades 1920.')

const place = (visible, born, union) => placeMarks(visible, born, union).map((m) => [m.text.split(':')[0], m.at, m.after])
const three = [{ id: 'a', year: 1950 }, { id: 'b', year: 1960 }, { id: 'c', year: 1960 }]
const steps = (...years) => ({ steps: years.map((year) => ({ year, text: 't', label: 'l' })) })

assert.deepEqual(place(three, null, undefined), [])
assert.deepEqual(place(three, 1950, undefined), [['1950', 'b', false]], 'födelseåret: före första händelsen efter året')
assert.deepEqual(place(three, 1960, undefined), [], 'inget födelsemärke utan senare händelse')
assert.deepEqual(place(three, null, steps(1950, 1951, 1960, 1961)),
  [['1950', 'a', false], ['1951', 'b', false], ['1960', 'b', false], ['1961', 'c', true]], 'förbundet: samma år eller senare, annars sist')
const tie = placeMarks(three, 1955, steps(1954, 1955, 1956))
assert.deepEqual(tie.map((m) => [m.year, m.union]), [[1954, true], [1955, false], [1955, true], [1956, true]], 'i årsordning, födelseåret först vid samma år')
assert.deepEqual(place([], 1950, steps(1950)), [], 'inga träffar, inga märken')
assert.deepEqual(place(three, null, { steps: [{ year: 1950, text: 't' }] }), [], 'ett steg utan label får inget märke')
assert.deepEqual(place(events, null, get('byggnads')).pop(), ['2024', events[events.length - 1].id, true], 'Målarna 2024 står efter den sista händelsen')

console.log(`förbunden: alla kontroller OK, ${unions.length} förbund`)
