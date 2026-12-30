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

// Läget på sidan vid omladdning, när man kommer tillbaka från en annan sida och när en
// vy stängs. Webbläsaren försöker själv, men oftast innan React har ritat tidslinjen, och
// då hamnade besökaren överst. Med #id i adressen rullar Timeline till kortet i stället.
// Kortet sparas också: förbundets panel och märken är borta när man kommer tillbaka, så
// samma antal pixlar ner är då ett annat ställe.
function savePlace() {
  // Det sista kortet som börjar ovanför skärmens överkant, annars det första.
  let card
  for (const el of document.querySelectorAll('main button[id]')) {
    const top = el.getBoundingClientRect().top
    if (card && top > 0) break
    card = { id: el.id, top }
  }
  try {
    history.replaceState({ ...history.state, y: scrollY, card }, '')
  } catch {
    // Se keep(): platsen är inte värd ett fel.
  }
}

export function restorePlace() {
  const { y, card } = history.state ?? {}
  if (location.hash || y === undefined) return
  const el = card && document.getElementById(card.id)
  scrollTo(0, el ? scrollY + el.getBoundingClientRect().top - card.top : y)
}

// En vy öppnas som ett eget steg. Platsen sparas först: stegets kopia gäller när vyn stängs.
export function pushView(id) {
  savePlace()
  history.pushState({ ...history.state, [id]: true }, '')
}

// Sparas när rullningen stannat, inte i pagehide: Chromium kastar det som skrivs där vid
// omladdning, och en telefon som slänger en flik i bakgrunden skickar ingen.
export function keepPlace() {
  history.scrollRestoration = 'manual' // annars rullar webbläsaren efter restorePlace()
  let timer
  const save = () => {
    clearTimeout(timer)
    timer = setTimeout(savePlace, 300)
  }
  addEventListener('scroll', save)
  // Öppnades en ruta inom 300 ms hamnade platsen i rutans steg, inte i det man kommer tillbaka till.
  addEventListener('popstate', save)
  return () => {
    clearTimeout(timer)
    removeEventListener('scroll', save)
    removeEventListener('popstate', save)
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
