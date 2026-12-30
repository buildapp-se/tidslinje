// Snabbkoll på strejkkartan.  Kör:  node scripts/test_strikes.js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  EVENT_PLACES, FIRST, LAST, eventsAt, labels, nationalUpTo, nearest, placeAt, readPlaces, searchPlaces, summary, totalUpTo,
} from '../src/strikes.js'

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf-8')
const data = JSON.parse(read('../src/data/strikes.json'))
const events = JSON.parse(read('../src/data/events.json'))
const places = readPlaces(data)
const find = (name, county) => places.find((p) => p.name === name && (!county || p.county === county))

// Summorna är källans: 4 686 rader och 8 546 arbetsnedläggelser, inget borttappat på vägen.
assert.deepEqual([data.rows, data.total], [4686, 8546])
assert.equal(nationalUpTo(data, LAST), 8546)
assert.equal(places.reduce((sum, p) => sum + p.total, 0) + totalUpTo(data.unplaced, LAST), 8546)
assert.equal(nationalUpTo(data, 1862), 0)
assert.equal(nationalUpTo(data, 1909) - nationalUpTo(data, 1908), 117)

const [width, height] = data.size
for (const p of places) {
  assert.ok(p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height, `${p.name} ligger utanför kartan`)
  assert.ok(p.county, p.name)
  for (const [year, n] of p.years) assert.ok(year >= FIRST && year <= LAST && n > 0, `${p.name} ${year}`)
  assert.deepEqual(p.years.map(([y]) => y), [...new Set(p.years.map(([y]) => y))].sort(), p.name)
}
assert.equal(new Set(places.map((p) => `${p.name}, ${p.county}`)).size, places.length, 'samma namn i samma län går inte att skilja åt')
assert.match(data.outline, /^M[\d Mlz-]+z$/)

// Fem orter mot raderna i källans fil, lästa 2026-12-30. Stockholm är märkt "oprecis" i källan
// från 1903 men ska vara med, och Helsingborg är två stavningar i källan (111 och 77).
assert.deepEqual(['Stockholm', 'Malmö', 'Norrköping', 'Sundsvall', 'Adelsö', 'Helsingborg'].map((name) => find(name).total), [882, 380, 163, 96, 2, 188])
assert.equal(totalUpTo(find('Sundsvall').series, 1890), 10)

// Sökningen.
const names = (query) => searchPlaces(places, query).map((p) => p.name)
assert.equal(names('malmo')[0], 'Malmö')
assert.equal(names('  NORRKÖP ')[0], 'Norrköping')
assert.equal(names('gefle')[0], 'Gävle', 'källans gamla stavning')
assert.equal(names('lund')[0], 'Lund', 'hela namnet före längre namn')
assert.equal(names('s').length, 8)
assert.deepEqual([names(''), names('  '), names('xyzzy'), names('(((')], [[], [], [], []])
assert.equal(searchPlaces(places, 'alby').filter((p) => p.name === 'Alby').length, 2, 'samma namn i två län')

// Närmaste orter i avståndsordning, aldrig orten själv.
for (const name of ['Stockholm', 'Kiruna', 'Kramfors']) {
  const place = find(name)
  const near = nearest(places, place)
  const far = near.map((p) => Math.hypot(p.x - place.x, p.y - place.y))
  assert.equal(near.length, 5)
  assert.deepEqual(far, [...far].sort((a, b) => a - b), name)
  assert.ok(!near.includes(place))
}

// Trycket på kartan: närmast inom räckhåll, och bara prickar som syns det året.
const radius = (n) => 5 * Math.sqrt(n)
const kramfors = find('Kramfors')
assert.equal(placeAt(places, find('Malmö'), LAST, 100, radius).name, 'Malmö')
assert.equal(placeAt(places, find('Malmö'), 1870, 10, radius), null, 'ingen prick i Malmö före 1883')
assert.equal(placeAt(places, { x: 0, y: 0 }, LAST, 100, radius), null)
assert.equal(placeAt(places, kramfors, LAST, 100, radius).total, Math.max(...places.filter((p) => p.x === kramfors.x && p.y === kramfors.y).map((p) => p.total)), 'störst vinner på samma punkt')

const malmo = find('Malmö')
assert.equal(placeAt(places, { x: malmo.x + 85, y: malmo.y }, LAST, 100, radius).name, 'Malmö', 'ett tryck på den stora pricken är orten själv, inte en liten under den')

// Namnen på kartan: en prick utanför kanten får inget namn, det kapades ("Karlsk").
const dot = (name, x, y) => ({ place: { id: name, name }, x, y, r: 5, n: 3 })
const named = labels([dot('Vänster', -9, 50), dot('Höger', 309, 90), dot('Mitten', 150, 130)], null, 300, 300, 1, 0, 0)
assert.deepEqual(named.map((l) => l.text), ['Mitten'])

// Händelserna finns i båda filerna, inom kartans år.
for (const [id, name, county] of EVENT_PLACES) {
  const event = events.find((e) => e.id === id)
  assert.ok(event && event.year >= FIRST && event.year <= LAST, id)
  assert.ok(find(name, county), `${name}, ${county}`)
  assert.ok(eventsAt(find(name, county)).includes(id))
}
assert.deepEqual(eventsAt(find('Seskarö', 'Hallands län')), [], 'fel Seskarö')

// Texten.
const text = (...years) => summary({ years, total: years.reduce((sum, [, n]) => sum + n, 0) })
assert.equal(text([1918, 1]), '1 känd arbetsnedläggelse, år 1918.')
assert.equal(text([1918, 3]), '3 kända arbetsnedläggelser, alla 1918.')
assert.equal(text([1918, 1], [1920, 1]), '2 kända arbetsnedläggelser, den första 1918, aldrig mer än en på ett år.')
assert.equal(text([1870, 1], [1919, 12]), '13 kända arbetsnedläggelser, den första 1870, flest 1919 (12).')
assert.equal(text([1870, 1], [1919, 2], [1920, 2], [1921, 2]), '7 kända arbetsnedläggelser, den första 1870, flest 1919, 1920 och 1921 (2 vardera).')
assert.equal(text([1870, 2], [1919, 2], [1920, 2], [1921, 2]), '8 kända arbetsnedläggelser, den första 1870, som mest 2 på ett år.')
for (const p of places) assert.ok(!/undefined|NaN/.test(summary(p)), p.name)

// Lookbehind ger en tom sida i Safari före 16.4.
assert.ok(!/\(\?<[=!]/.test(read('../src/strikes.js') + read('../src/components/StrikeMapView.jsx')))

console.log(`strejkkartan: alla kontroller OK, ${places.length} orter`)
