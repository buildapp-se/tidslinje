// Snabbkoll på "Arbetsåret".  Kör:  node scripts/test_worktime.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { STEPS, compare, describe, difference, parseOwn, weekHours, yearHours } from '../src/worktime.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)

// Stegen, mot tabellen i SOU 2001:91.
assert.deepEqual(STEPS.map((s) => [s.year, s.hours, s.weeks, yearHours(s.hours, s.weeks)]), [
  [1915, 57, 0, 2964], [1920, 48, 0, 2496], [1938, 48, 2, 2400], [1951, 48, 3, 2352], [1960, 45, 3, 2205],
  [1963, 45, 4, 2160], [1969, 42.5, 4, 2040], [1973, 40, 4, 1920], [1978, 40, 5, 1880],
])
for (const { event } of STEPS) assert.ok(!event || events.some((e) => e.id === event), event)
assert.equal(describe(STEPS[2]), '1938: 48 timmar i veckan, 2 veckors semester, 2\u00a0400 timmar på ett år')
assert.equal(describe(STEPS[0]), 'omkring 1915: omkring 57 timmar i veckan, ingen lagstadgad semester, omkring 2\u00a0960 timmar på ett år')

// Staplarna visar samma år som summan, även med en påbörjad ledig vecka.
for (const [hours, weeks] of [[48, 0], [40, 5], [40, 5.6], [80, 12]]) {
  const bars = weekHours(hours, weeks)
  assert.equal(bars.length, 52)
  assert.ok(Math.abs(bars.reduce((a, b) => a + b, 0) - yearHours(hours, weeks)) < 1e-6, `${hours} och ${weeks}`)
}
assert.deepEqual(weekHours(40, 2).flatMap((hours, i) => (hours === 0 ? [i + 1] : [])), [27, 28])
assert.ok(Math.abs(weekHours(40, 5.6)[31] - 16) < 1e-9, 'sjätte veckan är 0,4 arbetsvecka')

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
assert.equal(compare(normal, y1915), 'Ditt år är 1\u00a0880 timmar. Det är ungefär 1\u00a0080 färre än omkring 1915. Skillnaden motsvarar ungefär 27 av dina arbetsveckor.')
assert.equal(compare(normal, y1938), 'Ditt år är 1\u00a0880 timmar. Det är 520 färre än 1938. Skillnaden motsvarar ungefär 13 av dina arbetsveckor.')
assert.equal(compare(normal, y1978), 'Ditt år är 1\u00a0880 timmar. Det är lika många som 1978.')
assert.equal(compare(parseOwn('57', '0'), y1915), 'Ditt år är 2\u00a0964 timmar. Det är ungefär lika många som omkring 1915.')
assert.equal(compare(parseOwn('40', '20'), y1978), 'Ditt år är 1\u00a0920 timmar. Det är 40 fler än 1978. Skillnaden motsvarar ungefär en av dina arbetsveckor.')
assert.equal(compare(parseOwn('40', '28'), y1978), 'Ditt år är 1\u00a0856 timmar. Det är 24 färre än 1978.', 'under en vecka')
assert.equal(compare(parseOwn('80', '0'), y1978), 'Ditt år är 4\u00a0160 timmar. Det är 2\u00a0280 fler än 1978. Skillnaden motsvarar ungefär 29 av dina arbetsveckor.')
assert.ok(compare(parseOwn('1', '0'), y1978).endsWith('ungefär 1\u00a0828 av dina arbetsveckor.'), 'tusental skrivs med mellanslag även för veckorna')

console.log('arbetsåret: alla kontroller OK')
