// "Arbetsåret": hur många timmar ett helt års arbete var, och hur besökarens
// eget år står sig. Ren JavaScript som born.js, så att
// `node scripts/test_worktime.js` kan köra den.

// Varje steg läst i SOU 2001:91, tabellen i kapitel 2 och avsnitt 2.1, 2026-12-29.
// `approx`: källan säger "omkring 57 timmar i mitten på 1910-talet", så inget
// tal för det steget får se exakt ut. `event`: id ur events.json.
export const STEPS = [
  { year: 1915, hours: 57, weeks: 0, approx: true, text: 'Så lång var arbetarnas vanliga vecka. Ingen lag gav rätt till semester.' },
  { year: 1920, hours: 48, weeks: 0, text: 'Lagen om 48 timmar i veckan gäller.', event: '1919-8timmar' },
  { year: 1938, hours: 48, weeks: 2, text: 'Två veckors semester blir lag.', event: '1938-semesterlagen' },
  { year: 1951, hours: 48, weeks: 3, text: 'Semestern blir tre veckor.', event: '1951-3veckor' },
  { year: 1960, hours: 45, weeks: 3, text: 'Veckan är nere i 45 timmar, efter en timme kortare vecka varje år.' },
  { year: 1963, hours: 45, weeks: 4, text: 'Semestern blir fyra veckor.', event: '1963-4veckor' },
  { year: 1969, hours: 42.5, weeks: 4, text: 'Veckan är nere i 42,5 timmar.' },
  { year: 1973, hours: 40, weeks: 4, text: '40 timmar i veckan gäller fullt ut.', event: '1971-arbetstid' },
  { year: 1978, hours: 40, weeks: 5, text: 'Semestern blir fem veckor.', event: '1978-5veckor' },
]

export const SOURCES = [
  { label: 'SOU 2001:91', url: 'https://lagen.nu/sou/2001:91' },
  { label: 'semesterlagen (1977:480), 4 §', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/semesterlag-1977480_sfs-1977-480/' },
]

const WEEKS = 52
// Ledigheten ritas i ett stycke från vecka 27.
const FIRST_FREE = 26

export const yearHours = (hours, weeks) => hours * (WEEKS - weeks)

// Timmarna vecka för vecka. En påbörjad ledig vecka (28 dagar är 5,6 veckor) blir en lägre stapel.
export const weekHours = (hours, weeks) =>
  Array.from({ length: WEEKS }, (_, i) => hours * (1 - Math.min(1, Math.max(0, i < FIRST_FREE ? 0 : weeks - (i - FIRST_FREE)))))

export const comma = (value) => String(value).replace('.', ',')
export const thousands = (value) => String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')

// Årtal och årssumma som de får visas: ett ungefärligt steg avrundas till tiotal.
const about = (step) => (step.approx ? 'omkring ' : '')
export const stepYear = (step) => `${about(step)}${step.year}`
const tens = (step, value) => (step.approx ? Math.round(value / 10) * 10 : value)
export const stepTotal = (step) => thousands(tens(step, yearHours(step.hours, step.weeks)))
export const stepHoliday = (step) => (step.weeks ? `${step.weeks} veckors semester` : 'ingen lagstadgad semester')
export const describe = (step) =>
  `${stepYear(step)}: ${about(step)}${comma(step.hours)} timmar i veckan, ${stepHoliday(step)}, ${about(step)}${stepTotal(step)} timmar på ett år`

// null betyder: inget användbart tal (ännu).
export function parseHours(text) {
  if (!/^\d{1,2}([.,]\d{1,2})?$/.test(text.trim())) return null
  const hours = Number(text.trim().replace(',', '.'))
  return hours >= 1 && hours <= 80 ? hours : null
}

export function parseDays(text) {
  if (!/^\d{1,2}$/.test(text.trim())) return null
  const days = Number(text.trim())
  return days <= 60 ? days : null
}

// Fem semesterdagar är en vecka.
export function parseOwn(hoursText, daysText) {
  const hours = parseHours(hoursText)
  const days = parseDays(daysText)
  return hours === null || days === null ? null : { hours, weeks: days / 5 }
}

// Skillnaden mot ett steg, i timmar och i besökarens egna arbetsveckor.
export function difference(own, step) {
  const hours = Math.round(yearHours(own.hours, own.weeks)) - yearHours(step.hours, step.weeks)
  return { hours, weeks: Math.abs(hours) / own.hours }
}

export function compare(own, step) {
  const { hours, weeks } = difference(own, step)
  const shown = tens(step, Math.abs(hours))
  const roughly = step.approx ? 'ungefär ' : ''
  const total = `Ditt år är ${thousands(yearHours(own.hours, own.weeks))} timmar.`
  if (shown === 0) return `${total} Det är ${roughly}lika många som ${stepYear(step)}.`
  const relation = `${total} Det är ${roughly}${thousands(shown)} ${hours < 0 ? 'färre' : 'fler'} än ${stepYear(step)}.`
  if (weeks < 1) return relation
  const count = Math.round(weeks)
  return `${relation} Skillnaden motsvarar ungefär ${count === 1 ? 'en' : thousands(count)} av dina arbetsveckor.`
}
