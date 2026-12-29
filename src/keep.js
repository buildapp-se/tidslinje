// Sökning, födelseår, spelomgång och ritad kurva som ska finnas kvar när vyn stängs och när sidan
// laddas om. De ligger i flikens historiksteg (history.state): inte i adressen,
// för en delad länk ska visa hela tidslinjen, och inte i localStorage, som
// integritet.html lovar att sajten inte använder. Borta när fliken stängs.
//
// Ändras formen på det som sparas: byt namn på nyckeln, annars läser en öppen
// flik in den gamla formen efter en deploy.
export let kept = history.state?.kept ?? {}

// Minnet är facit. Varje steg i historiken har sin egen kopia, så App kallar
// keep() även efter bakåt och framåt, då steget kan bära en äldre.
export function keep(part) {
  kept = { ...kept, ...part }
  try {
    history.replaceState({ ...history.state, kept }, '')
  } catch {
    // Safari tillåter 100 anrop per 30 sekunder. Minnet gäller ändå, och nästa ändring sparar allt.
  }
}

// Ett steg bakåt, högst ett åt gången: back() är asynkront, och ett andra anrop
// innan popstate kommit hade lämnat sajten.
let backing = false
export function back() {
  if (backing) return
  backing = true
  addEventListener('popstate', () => { backing = false }, { once: true })
  history.back()
}
