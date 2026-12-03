// Direktlänk till en enskild händelse: `#id` sist i adressen.
//
// Ren JavaScript som `search.js`, så att `node scripts/test_link.js` kan köra
// den. Id:n är a-z, siffror och bindestreck (se events.schema.json) och
// behöver därför ingen kodning i adressen.

// Händelsen som adressens hash pekar på, eller null när hashen är tom eller
// inte är ett id (en gammal länk till en händelse som bytt id visar tidslinjen).
export function eventFromHash(events, hash) {
  return events.find((e) => `#${e.id}` === hash) ?? null
}

// Adressen att dela. Sökord och annat efter `?` följer inte med: länken ska
// visa händelsen, inte den som delade.
export function eventUrl(href, id) {
  const { origin, pathname } = new URL(href)
  return `${origin}${pathname}#${id}`
}
