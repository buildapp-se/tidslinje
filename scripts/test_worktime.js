// Snabbkoll på "Arbetsåret".  Kör:  node scripts/test_worktime.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { STEPS, compare, describe, difference, parseOwn, yearHours } from '../src/worktime.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)

// Stegen, mot tabellen i SOU 2001:91.
assert.deepEqual(STEPS.map((s) => [s.year, s.hours, s.weeks, yearHours(s.hours, s.weeks)]), [
  [1915, 57, 0, 2964], [1920, 48, 0, 2496], [1938, 48, 2, 2400], [1951, 48, 3, 2352], [1960, 45, 3, 2205],
  [1963, 45, 4, 2160], [1969, 42.5, 4, 2040], [1973, 40, 4, 1920], [1978, 40, 5, 1880],
])
for (const { event } of STEPS) assert.ok(!event || events.some((e) => e.id === event), event)
assert.equal(describe(STEPS[2]), '48 timmar i veckan, 2 veckors semester.')
assert.equal(describe(STEPS[0]), 'Omkring 57 timmar i veckan, ingen lagstadgad semester.')

// Det besökaren skriver.
assert.deepEqual(parseOwn('38,25', '30'), { hours: 38.25, weeks: 6 })
assert.deepEqual(parseOwn(' 38.25 ', '0'), { hours: 38.25, weeks: 0 })
assert.deepEqual(parseOwn('80', '60'), { hours: 80, weeks: 12 })
for (const hours of ['', 'abc', '0', '0,5', '81', '80,5', '-1', '4e1', '38,', '1 0']) assert.equal(parseOwn(hours, '25'), null, `"${hours}" timmar`)
for (const days of ['', 'abc', '25,5', '61', '-1']) assert.equal(parseOwn('40', days), null, `"${days}" dagar`)

// Meningen. 1915 är ungefärligt, så där får inget tal se exakt ut.
const [y1915, , y1938] = STEPS
const y1978 = STEPS.at(-1)
const normal = parseOwn('40', '25')
assert.deepEqual([difference(normal, y1915).hours, Math.round(difference(normal, y1915).weeks)], [-1084, 27])
assert.equal(compare(normal, y1915), 'Arbetaren omkring 1915 hade ungefär 1\u00a0080 timmar mer än du. Skillnaden är ungefär 27 av dina arbetsveckor.')
assert.equal(compare(normal, y1938), 'Arbetaren 1938 hade 520 timmar mer än du. Skillnaden är ungefär 13 av dina arbetsveckor.')
assert.equal(compare(normal, y1978), 'Du har lika många timmar som arbetaren 1978.')
assert.equal(compare(parseOwn('57', '0'), y1915), 'Du har ungefär lika många timmar som arbetaren omkring 1915.')
assert.equal(compare(parseOwn('40', '20'), y1978), 'Du har 40 timmar mer än arbetaren 1978. Skillnaden är ungefär en av dina arbetsveckor.')
assert.equal(compare(parseOwn('40', '28'), y1978), 'Arbetaren 1978 hade 24 timmar mer än du.', 'under en vecka')
assert.equal(compare(parseOwn('80', '0'), y1978), 'Du har 2\u00a0280 timmar mer än arbetaren 1978. Skillnaden är ungefär 29 av dina arbetsveckor.')
assert.ok(compare(parseOwn('1', '0'), y1978).endsWith('ungefär 1\u00a0828 av dina arbetsveckor.'), 'tusental skrivs med mellanslag även för veckorna')

console.log('arbetsåret: alla kontroller OK')
