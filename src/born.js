// Födelseåret: tidslinjen i förhållande till besökarens eget liv.
// Ren JavaScript som search.js, så att `node scripts/test_born.js` kan köra den.

// Rättigheterna i panelen, i årsordning. Id ur events.json.
export const MILESTONES = [
  '1919-8timmar',
  '1938-semesterlagen',
  '1955-sjukforsakring',
  '1974-las-fml',
  '1974-foraldraforsakring',
  '1976-mbl',
]

export const FIRST_BORN = 1920

// Året före den sista händelsen, så att något alltid har hänt efter födelseåret.
export function lastBorn(events) {
  return Math.max(...events.map((e) => e.year)) - 1
}

// Panelens första mening. Listan är till största delen äldre än besökaren, och det
// ska stå där: förut stod bara hur många händelser som kommit efter.
export function olderText(events, born) {
  const older = MILESTONES.filter((id) => events.find((e) => e.id === id).year < born).length
  return `${older === MILESTONES.length ? 'Alla' : `${older} av de`} ${MILESTONES.length} rättigheterna i listan är äldre än du.`
}

// null betyder: inget användbart år (ännu).
export function parseBorn(text, events) {
  const digits = text.trim()
  if (!/^\d{4}$/.test(digits)) return null
  const year = Number(digits)
  return year >= FIRST_BORN && year <= lastBorn(events) ? year : null
}

// "året du fyllde", aldrig "du var": födelsedagen är okänd.
export function relation(year, born) {
  if (year < born) return `${born - year} år innan du föddes`
  if (year === born) return 'året du föddes'
  return `året du fyllde ${year - born}`
}
