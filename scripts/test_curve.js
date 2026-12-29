// Snabbkoll på "Rita kurvan".  Kör:  node scripts/test_curve.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  EMPTY, FIRST, GIVEN_UNTIL, KNOTS, LAST, MARKS, SEGMENTS,
  decimal, fill, isComplete, nearestKnot, restore, score, setKnot, valueAt,
} from '../src/curve.js'

const events = JSON.parse(
  readFileSync(fileURLToPath(new URL('../src/data/events.json', import.meta.url)), 'utf-8'),
)

// Siffrorna: i årsordning, rimliga, och varje år som ska gissas har ett eget värde.
const points = SEGMENTS.flat()
assert.deepEqual(points, points.toSorted((a, b) => a[0] - b[0]))
assert.equal(new Set(points.map(([year]) => year)).size, points.length)
assert.ok(points.every(([, value]) => value >= 0 && value <= 100))
assert.deepEqual([points[0][0], points.at(-1)[0]], [FIRST, LAST])
for (const year of [GIVEN_UNTIL, ...KNOTS]) assert.ok(points.some(([y]) => y === year), `${year} har ett värde`)
for (const { id, year } of MARKS) {
  assert.equal(events.find((e) => e.id === id)?.year, year, id)
  assert.ok(valueAt(year) > 0)
}
assert.equal(valueAt(1993), Math.max(...points.map(([, value]) => value)), 'texten säger att kurvan är högst 1993')
assert.equal(decimal(valueAt(2007)), '74,1', 'mitt emellan 2006 och 2008')
assert.throws(() => valueAt(1987), 'ingen kurva mellan serierna')

// Poängen: 11 år, alla 10 enheter för högt utom 1990 som är 20 för lågt.
const exact = KNOTS.map(valueAt)
assert.equal(score(exact).average, 0)
assert.equal(score(exact.map(Math.round)).exact, true)
const off = score(exact.map((value, i) => (KNOTS[i] === 1990 ? value - 20 : value + 10)))
assert.ok(Math.abs(off.average - (10 * 10 + 20) / 11) < 1e-9)
assert.deepEqual([off.year, off.exact, off.actual], [1990, false, 81.4])
assert.equal(score(exact.map((value) => value + 8)).year, 1930, 'det tidigaste året vid lika')

// Ett svep fyller varje år det passerar, åt båda hållen, och inget annat.
const a = { year: 1925, value: 20 }
const b = { year: 1965, value: 60 }
const swept = [25, 35, 45, 55, null, null, null, null, null, null, null]
assert.deepEqual(fill(EMPTY, a, b), swept)
assert.deepEqual(fill(EMPTY, b, a), swept)
assert.deepEqual(fill(EMPTY, { year: 1931, value: 5 }, { year: 1939, value: 9 }), EMPTY)
assert.equal(fill(swept, { year: 1940, value: 80 }, { year: 1940, value: 81 })[1], 81, 'rakt upp gäller det sista läget')
assert.ok(EMPTY.every((value) => value === null), 'den tomma gissningen ändras aldrig')

// Gränserna, och närmaste år för ett enkelt tryck.
assert.deepEqual([setKnot(EMPTY, 0, 140)[0], setKnot(EMPTY, 0, -3)[0]], [100, 0])
assert.deepEqual(fill(EMPTY, { year: 1920, value: -50 }, { year: 1930, value: 170 })[0], 100)
assert.deepEqual([1920, 1934, 1936, 2021, 2023, 2024].map((year) => KNOTS[nearestKnot(year)]), [1930, 1930, 1940, 2020, 2024, 2024])

// Det som sparats i fliken kan vara trasigt eller från en annan version.
const full = KNOTS.map(() => 50)
assert.equal(isComplete(full), true)
assert.deepEqual(restore({ guess: full, revealed: true }), { guess: full, revealed: true })
assert.equal(restore({ guess: swept, revealed: true }).revealed, false, 'inget facit för en halv gissning')
for (const broken of [undefined, null, 'x', {}, { guess: [1] }, { guess: full.map(() => '5') }, { guess: full.map(() => 101) }, { guess: full.map(() => 0.5) }]) {
  assert.deepEqual(restore(broken), { guess: EMPTY, revealed: false })
}

console.log('kurvan: alla kontroller OK')
