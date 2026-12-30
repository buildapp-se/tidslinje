// "Strejkkartan": kända arbetsnedläggelser per ort 1859 till 1938. Ren JavaScript som
// worktime.js, så att `node scripts/test_strikes.js` kan köra den. Siffrorna ligger i
// data/strikes.json, som scripts/build_strikes.py gör. Alla funktioner får datan som
// argument: filen hämtas först när vyn öppnas.
import { normalize } from './search.js'
import { thousands } from './worktime.js'

export const FIRST = 1859
export const LAST = 1938

export const SOURCES = [
  { label: 'datamängden hos DataverseNL', url: 'https://doi.org/10.34894/49KG6B' },
  { label: 'Lunds universitets beskrivning', url: 'https://www.lusem.lu.se/organisation/department-economic-history/research-department-economic-history/databases-department-economic-history/economic-history-data/labour-conflicts-location-1859-1938' },
]
export const CRITIQUE = { label: 'Karlsson 2019', url: 'https://lup.lub.lu.se/search/files/62624795/LUPEH_192.pdf' }

// Händelser vars egen text nämner platsen. Ådalen är en dalgång; skotten föll i Lunde.
export const EVENT_PLACES = [
  ['1879-sundsvall', 'Sundsvall', 'Västernorrlands län'],
  ['1890-folkets-hus', 'Kristianstad', 'Skåne län'],
  ['1899-akarpslagen', 'Åkarp', 'Skåne län'],
  ['1908-amalthea', 'Malmö', 'Skåne län'],
  ['1917-seskaro', 'Seskarö', 'Norrbottens län'],
  ['1931-adalen', 'Ådalen', 'Västernorrlands län'],
  ['1931-adalen', 'Lunde', 'Västernorrlands län'],
  ['1938-saltsjobad', 'Saltsjöbaden', 'Stockholms län'],
]

// Listan [år, antal, år, antal, ...] som par.
const pairs = (series) => Array.from({ length: series.length / 2 }, (_, i) => [series[2 * i], series[2 * i + 1]])
export const totalUpTo = (series, year) => pairs(series).reduce((sum, [y, n]) => (y <= year ? sum + n : sum), 0)

// Orterna i läsbar form, störst först (så ligger de i filen).
export const readPlaces = (data) =>
  data.places.map(([name, county, x, y, series, also], id) => ({
    id, name, county: data.counties[county], x, y, years: pairs(series), series, also, total: totalUpTo(series, LAST),
  }))

// Landets summa räknar även det som inte gick att sätta ut på kartan.
export const nationalUpTo = (data, year) =>
  data.places.reduce((sum, p) => sum + totalUpTo(p[4], year), totalUpTo(data.unplaced, year))

// Början av namnet går före början av ett senare ord, som går före mitt i ordet. Inom
// varje grupp störst först. Källans gamla stavning går också att söka på.
export function searchPlaces(places, query, limit = 8) {
  const term = normalize(query).trim().replace(/\s+/g, ' ')
  if (!term) return []
  const rank = ({ name, also }) => Math.min(...[name, ...(also?.split(', ') ?? [])].map(normalize).map((text) => {
    if (text === term) return 0
    if (text.startsWith(term)) return 1
    if (text.includes(` ${term}`) || text.includes(`-${term}`)) return 2
    return text.includes(term) ? 3 : 4
  }))
  return places.map((place) => [rank(place), place]).filter(([r]) => r < 4).sort((a, b) => a[0] - b[0]).slice(0, limit).map(([, place]) => place)
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

export const nearest = (places, place, limit = 5) =>
  places.filter((p) => p !== place).sort((a, b) => distance(a, place) - distance(b, place)).slice(0, limit)

// Pricken man menade: den vars kant är närmast, inom räckhåll. Mätt från mitten gav ett tryck
// på Malmös stora prick en liten ort under den. Ligger flera på samma punkt vinner den
// största; de andra går att söka fram eller står under "Närmaste orter".
export function placeAt(places, point, year, reach, radius) {
  let best = null
  for (const place of places) {
    const n = totalUpTo(place.series, year)
    const d = distance(place, point) - radius(n)
    if (n > 0 && d <= reach && (!best || d < best.d)) best = { place, d }
  }
  return best?.place ?? null
}

export const stoppages = (n) => `${thousands(n)} ${n === 1 ? 'känd arbetsnedläggelse' : 'kända arbetsnedläggelser'}`

const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} och ${items[items.length - 1]}` : String(items[0]))

export function summary({ total, years }) {
  if (total === 1) return `1 känd arbetsnedläggelse, år ${years[0][0]}.`
  const top = Math.max(...years.map(([, n]) => n))
  const tops = years.filter(([, n]) => n === top).map(([y]) => y)
  const start = `${stoppages(total)}, den första ${years[0][0]}`
  if (years.length === 1) return `${stoppages(total)}, alla ${years[0][0]}.`
  if (top === 1) return `${start}, aldrig mer än en på ett år.`
  if (tops.length > 3) return `${start}, som mest ${top} på ett år.`
  return `${start}, flest ${list(tops)} (${top}${tops.length > 1 ? ' vardera' : ''}).`
}

// Namn på de största orterna, så långt de får plats utan att krocka med varandra eller med
// en annan namngiven prick. Den valda går först. I väster hamnar namnet i havet till vänster.
export function labels(dots, chosen, w, h, rem, west, apart) {
  const out = []
  for (const dot of [...(chosen ? [chosen] : []), ...dots]) {
    if (out.length > 7) break
    if (dot.place === chosen?.place && out.length) continue
    if (dot.x < 0 || dot.x > w) continue // pricken är utanför kartan, och då kapades namnet vid kanten
    const text = dot === chosen ? `${dot.place.name}: ${thousands(dot.n)}` : dot.place.name
    const wide = (text.length * (dot === chosen ? 8 : 6.6) + 4) * rem
    const fits = { right: dot.x + dot.r + 4 + wide < w, left: dot.x - dot.r - 4 - wide > 0 }
    const right = dot.x < west ? !fits.left : fits.right
    if (!fits[right ? 'right' : 'left']) continue
    const from = right ? dot.x - dot.r : dot.x - dot.r - 4 - wide
    const box = { left: from, right: from + 2 * dot.r + 4 + wide, top: dot.y - 9 * rem - apart, bottom: dot.y + 9 * rem + apart }
    if (box.top < -apart || box.bottom > h + apart) continue
    if (out.some((o) => box.left < o.box.right && o.box.left < box.right && box.top < o.box.bottom && o.box.top < box.bottom)) continue
    out.push({ dot, text, right, box })
  }
  return out
}

export const eventsAt = (place) =>
  EVENT_PLACES.filter(([, name, county]) => name === place.name && county === place.county).map(([id]) => id)
