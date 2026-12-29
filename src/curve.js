// "Rita kurvan": hur stor andel av löntagarna som var med i facket, och hur
// nära besökarens gissning kom. Ren JavaScript som game.js, så att
// `node scripts/test_curve.js` kan köra den.

// Ett urval ur tabell 42 (kolumn 1 till och med 1985, kolumn 4 från 1990) i
// Anders Kjellbergs rapport, läst mot tabellens sidor 2026-12-29. Värdet för
// 2024 är ur hans presentation 2026. Rapporten får inte spridas vidare: håll
// urvalet litet. Varje del är en egen serie med eget sätt att räkna, så kurvan
// får aldrig dras mellan delarna.
export const SEGMENTS = [
  [
    [1900, 8.9], [1905, 13.2], [1907, 27.1], [1909, 17.7], [1911, 13.6], [1915, 15.0], [1920, 30.8], [1922, 26.6],
    [1925, 31.6], [1930, 39.0], [1938, 54.0], [1940, 56.6], [1950, 67.3], [1960, 70.7], [1962, 71.5],
  ],
  [[1963, 64.8], [1970, 66.6], [1980, 78.2], [1985, 81.5]],
  [[1990, 81.4], [1993, 84.9], [2000, 80.6], [2006, 76.9], [2008, 71.2], [2010, 71.2], [2020, 68.9], [2024, 69]],
]

export const SOURCES = [
  { label: 'rapport 2024', url: 'https://lup.lub.lu.se/search/files/196092789/Kollektivavtalst_ckning_och_organisering_REV_2024_Kjellberg.pdf' },
  { label: 'presentation 2026', url: 'https://lucris.lub.lu.se/ws/portalfiles/portal/240252559/Anders_Kjellberg_NEPR_Akademikerne_Oslo_22_January_2026.pdf' },
]

export const FIRST = 1900
export const LAST = 2024
// Så långt får besökaren se den riktiga kurvan. Resten ritas.
export const GIVEN_UNTIL = 1920

// Åren gissningen gäller. En gissning är en lista med lika många heltal, eller
// null för ett år som inte är ritat.
export const KNOTS = [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024]
export const EMPTY = KNOTS.map(() => null)

// Händelserna i facit, id ur events.json. Texten säger bara vad siffrorna var,
// aldrig att händelsen ensam orsakade ändringen. `beside`: hur
// många px från punkten siffran står, så att den inte täcker kurvan.
export const MARKS = [
  { id: '1909-storstrejk', year: 1909, beside: [0, -48], text: 'Storstrejken: från 27\u00a0% 1907 till 14\u00a0% 1911' },
  { id: '1938-saltsjobad', year: 1938, beside: [14, 18], text: 'Saltsjöbadsavtalet: 54\u00a0% var med' },
  { id: '2007-a-kassa', year: 2007, beside: [0, -22], text: 'Dyrare a-kassa: från 77\u00a0% 2006 till 71\u00a0% 2008' },
]

const between = (from, to, year) =>
  from.year === to.year ? to.value : from.value + ((to.value - from.value) * (year - from.year)) / (to.year - from.year)

// Kurvans höjd ett år som ligger inne i en av delarna.
export function valueAt(year) {
  for (const segment of SEGMENTS) {
    const i = segment.findIndex(([y]) => y >= year)
    if (i === -1 || segment[0][0] > year) continue
    const [y, value] = segment[i]
    if (y === year) return value
    const [y0, value0] = segment[i - 1]
    return between({ year: y0, value: value0 }, { year: y, value }, year)
  }
  throw new Error(`Inget värde för ${year}`)
}

const percent = (value) => Math.round(Math.min(100, Math.max(0, value)))

export function setKnot(guess, index, value) {
  return guess.map((old, i) => (i === index ? percent(value) : old))
}

export function nearestKnot(year) {
  return KNOTS.reduce((best, knot, i) => (Math.abs(knot - year) < Math.abs(KNOTS[best] - year) ? i : best), 0)
}

// Ett drag mellan två lägen ({ year, value }) sätter varje år det passerade, så
// att ett snabbt svep inte hoppar över något.
export function fill(guess, from, to) {
  const first = Math.min(from.year, to.year)
  const last = Math.max(from.year, to.year)
  return guess.map((old, i) => (KNOTS[i] >= first && KNOTS[i] <= last ? percent(between(from, to, KNOTS[i])) : old))
}

export const isComplete = (guess) => guess.every((value) => value !== null)

// Hur fel gissningen låg i snitt, och året den låg längst ifrån (det tidigaste
// vid lika). `exact`: varje år är rätt på hela procent när.
export function score(guess) {
  const misses = KNOTS.map((year, i) => Math.abs(guess[i] - valueAt(year)))
  const worst = misses.indexOf(Math.max(...misses))
  return {
    average: misses.reduce((sum, miss) => sum + miss, 0) / misses.length,
    exact: misses.every((miss) => Math.round(miss) === 0),
    year: KNOTS[worst],
    guess: guess[worst],
    actual: valueAt(KNOTS[worst]),
  }
}

// Det sparade i fliken, eller en tom gissning om det inte går att använda.
export function restore(saved) {
  const guess = saved?.guess
  const ok = Array.isArray(guess) && guess.length === KNOTS.length &&
    guess.every((v) => v === null || (Number.isInteger(v) && v >= 0 && v <= 100))
  return ok ? { guess, revealed: saved.revealed === true && isComplete(guess) } : { guess: EMPTY, revealed: false }
}

export const decimal = (value) => value.toFixed(1).replace('.', ',')
