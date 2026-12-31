import { WikiIcon, PodcastIcon, VideoIcon } from './components/icons'

// Löser sökväg för bilder i public/ med hänsyn till Vite:s base-URL.
// Ligger här och inte i komponenterna: regeln måste vara identisk i kort och
// modal, och när den fanns i två kopior var det bara en tidsfråga innan de
// gled isär och bilderna slutade fungera under GitHub Pages underkatalog.
export function imgSrc(path) {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${import.meta.env.BASE_URL}${path}`
}

// Miniatyren (128 px, mittbeskuren) till kort och spel, som visar bilden i
// högst 64 px. Hela bilden är upp till 250 KB och behövs bara i modalen.
// Skapas av save_thumb() i scripts/download-images.py; en extern bild har
// ingen miniatyr och används som den är.
export function thumbSrc(path) {
  return imgSrc(path?.startsWith('images/') ? path.replace('images/', 'images/thumbs/') : path)
}

// Stora bilden (högst 640x400) på korten för de viktigaste händelserna.
// Skapas av save_card() i scripts/download-images.py.
export function cardSrc(path) {
  return imgSrc(path?.startsWith('images/') ? path.replace('images/', 'images/cards/') : path)
}

// Visas händelsen med stor bild? Kortet och epokens layout måste vara överens.
// Vid sökning är alla kort små, så att träffarna går att överblicka.
export function isLandmark(event, query = '') {
  return event.size === 'large' && Boolean(event.image) && !query.trim()
}

// Ikon per länktyp. Storleken skickas in eftersom kortet vill ha mindre
// ikoner än modalen, allt annat är gemensamt.
const ICON = { wiki: WikiIcon, podcast: PodcastIcon, video: VideoIcon }

export function linkIcon(type, className) {
  const Icon = ICON[type]
  return Icon ? <Icon className={className} /> : '🔗'
}

export const LINK_LABEL = { podcast: 'Podcast', video: 'Video', wiki: 'Läs mer' }

// onError på kortens och spelets miniatyrer: en bild som inte kan laddas (till
// exempel när nätet gått under besöket) döljs, i stället för en tom ram med
// webbläsarens trasiga-bild-ikon. Tailwinds preflight ger `[hidden]` display none.
// När nätet är tillbaka hämtas den igen; förut var den borta tills sidan laddades om.
export function hideBroken(e) {
  const img = e.currentTarget
  img.hidden = true
  addEventListener('online', () => {
    img.hidden = false
    img.src = img.src
  }, { once: true })
}

// min-h 44 px: tryckytan på telefon (Fitts, granskningen 2026-09-16)
export const CHIP = 'px-3 min-h-[44px] rounded-full text-sm border transition-colors'
// Tvingade färger tar bort bakgrunden, och då såg valt och ovalt filter likadana
// ut. Systemfärgen Highlight är det läget har för valt.
export const CHIP_ON = 'bg-accent text-white border-accent forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:border-[Highlight]'
export const CHIP_OFF = 'bg-white text-ink/70 border-ink/15 hover:border-accent/50'
