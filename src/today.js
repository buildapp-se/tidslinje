// "I dag": vad lagen säger nu, för de händelser som har en rad i today.json.
// Ren JavaScript som search.js, så att testerna och prerender.js kan köra den.
import entries from './data/today.json' with { type: 'json' }

const MONTHS = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

export function todayFor(eventId) {
  return entries.find((entry) => entry.events.includes(eventId))
}

// 2026-12-30 till "30 december 2026".
export function dateText(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]} ${year}`
}
