// Förbunden: vad de växte fram ur, och var i tidslinjen det hände.
// Ren JavaScript som born.js, så att `node scripts/test_unions.js` kan köra den.

export const GROUPS = ['LO', 'TCO', 'Saco']

// Stegen står i årsordning, så det första är roten.
export function origin({ formed, steps }) {
  const root = steps[0].year
  return `Bildades ${formed}.${root < formed ? ` Rötterna går tillbaka till ${root}.` : ''}`
}

// Märkena i tidslinjen: "här föds du" och förbundets steg som har en `label`.
// `at` är händelsen märket hör till, `after` att det står efter den i stället för före.
// Förbundets steg står före den första synliga händelsen samma år eller senare, annars
// sist: Målarna gick upp i Byggnads 2024, och den sista händelsen är från 2023.
export function placeMarks(visible, born, union) {
  if (visible.length === 0) return []
  const last = visible[visible.length - 1].id
  const marks = (union?.steps ?? []).filter((step) => step.label).map(({ year, label }) => {
    const next = visible.find((e) => e.year >= year)
    return { year, text: `${year}: ${label}`, union: true, at: next?.id ?? last, after: !next }
  })
  const next = born === null ? undefined : visible.find((e) => e.year > born)
  // Först i listan: sorteringen är stabil, så födelseåret kommer först vid samma år.
  if (next) marks.unshift({ year: born, text: `${born}: här föds du`, union: false, at: next.id, after: false })
  return marks.sort((a, b) => a.year - b.year)
}
