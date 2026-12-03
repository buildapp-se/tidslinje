// Spelets regler: lägg ett kort på rätt plats i en växande tidslinje.
//
// Ren JavaScript utan JSX och utan Vite-beroenden, av samma skäl som
// `search.js`: `node scripts/test_game.js` ska kunna köra reglerna direkt.

export const ROUNDS = 10

// Ett kort vars titel innehåller sitt eget årtal ("Storlockout 1980") avslöjar
// svaret och kan därför inte spelas.
export function playable(events) {
  return events.filter((e) => !e.title.includes(String(e.year)))
}

// Fisher-Yates. `random` skickas in så att testet kan styra blandningen.
export function shuffle(list, random = Math.random) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Plats `index` betyder "före timeline[index]", och timeline.length betyder
// sist. Samma år på båda sidor räknas som rätt: 1919 har tre händelser, och
// ingen ska behöva gissa ordningen inom ett år.
export function fits(timeline, card, index) {
  const before = timeline[index - 1]
  const after = timeline[index]
  return (!before || before.year <= card.year) && (!after || card.year <= after.year)
}

// Ett kort ligger öppet från början, resten dras ett i taget. `events` kan
// vara en enda epok: varje epok har fler spelbara kort än en omgång kräver
// (kontrolleras i test_game.js).
export function newGame(events, random = Math.random) {
  const [first, ...deck] = shuffle(playable(events), random).slice(0, ROUNDS + 1)
  return { timeline: [first], deck, score: 0, results: [], missed: [], last: null }
}

// Första platsen där kortet passar. Det finns alltid en, eftersom tidslinjen
// är sorterad.
export function rightIndex(timeline, card) {
  const i = timeline.findIndex((e) => card.year < e.year)
  return i === -1 ? timeline.length : i
}

// Som i Hitster: rätt lagt kort stannar i tidslinjen, fel lagt kort läggs åt
// sidan. `last` bär facit till återkopplingen: `index` är var kortet lades,
// `right` var det hörde hemma (samma plats när det var rätt). `missed` samlar
// de fel lagda korten i den ordning de kom, till slutskärmens lista.
export function place(game, index) {
  const [card, ...deck] = game.deck
  const ok = fits(game.timeline, card, index)
  const timeline = ok
    ? [...game.timeline.slice(0, index), card, ...game.timeline.slice(index)]
    : game.timeline
  const right = ok ? index : rightIndex(game.timeline, card)
  const results = [...(game.results ?? []), ok]
  const missed = ok ? (game.missed ?? []) : [...(game.missed ?? []), card]
  return { timeline, deck, score: game.score + (ok ? 1 : 0), results, missed, last: { card, ok, index, right } }
}

// Etiketten säger var kortet hamnar, i klartext. Den är både knappens synliga
// text och det skärmläsaren läser upp, så ingen aria-label behövs.
export function slotLabel(timeline, index) {
  const before = timeline[index - 1]
  const after = timeline[index]
  if (!before) return `Före ${after.year}`
  if (!after) return `Efter ${before.year}`
  if (before.year === after.year) return `Mellan ${before.year} och ${after.year} (samma år)`
  return `Mellan ${before.year} och ${after.year}`
}

// Slutomdömet efter omgången.
export function verdict(score) {
  if (score === ROUNDS) return 'Fullpott! Du kan din historia.'
  if (score >= 8) return 'Riktigt starkt.'
  if (score >= 5) return 'Godkänt, och mer än halvvägs.'
  return 'Tidslinjen är full av överraskningar. Ett varv till?'
}
