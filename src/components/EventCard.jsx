import { thumbSrc, cardSrc, isLandmark, linkIcon, LINK_LABEL, hideBroken } from '../shared'
import { matchHint } from '../search'
import { relation } from '../born'
import { todayFor } from '../today'

// Tailwind-klasser per kortstorlek
const SIZE = {
  large: 'p-5 shadow-md border-l-4',
  medium: 'p-4 shadow-xs border-l-2',
  small: 'p-3 border-l',
}

const TITLE_SIZE = {
  large: 'text-base',
  medium: 'text-sm',
  small: 'text-sm',
}

export default function EventCard({ event, query = '', born = null, onOpen }) {
  const hasLinks = event.links && event.links.length > 0
  const thumb    = thumbSrc(event.image)
  const showShort = event.size !== 'small'
  // Varför är kortet med i sökresultatet? Ledtråden visas bara när sökordet inte
  // redan syns på kortet, alltså när träffen sitter i den långa texten eller i
  // en tagg. Små kort visar ingen kort text, så för dem räknas bara år och titel.
  const hint = query
    ? matchHint(event, query, `${event.year} ${event.title} ${showShort ? event.short : ''}`)
    : null

  const year = event.year + (born !== null && event.year >= born ? `, ${relation(event.year, born)}` : '')
  const credit = event.imageCredit && [event.imageCredit.caption, event.imageCredit.by].filter(Boolean).join('. ')
  const landmark = isLandmark(event, query)
  const button = {
    id: event.id,
    onClick: () => onOpen(event),
    className: `
        text-left w-full bg-white rounded-lg border border-gray-100 [overflow-wrap:anywhere]
        border-l-accent hover:shadow-lg transition-shadow cursor-pointer
        ${landmark ? 'overflow-hidden shadow-md border-l-4' : SIZE[event.size]}
      `,
  }
  const links = hasLinks && (
    <span className="flex items-center gap-2 mt-2">
      {event.links.map((link, i) => (
        <span key={i} title={LINK_LABEL[link.type] || link.type} className="text-sm leading-none">
          {linkIcon(link.type, 'w-3.5 h-3.5')}
        </span>
      ))}
    </span>
  )

  // Vad lagen säger nu. Kapas aldrig, och sökningen letar inte här.
  const today = todayFor(event.id)
  const todayLine = today && (
    <span className={`mt-2.5 block border-t border-ink/15 pt-2 leading-relaxed text-ink ${landmark ? 'text-sm md:text-base' : 'text-xs'}`}>
      <span className="font-bold text-accent">I dag:</span> {today.short}
    </span>
  )

  // Stor bild: överst på mobil, vänstra halvan på desktop. Bilden har ingen
  // omslutande ruta: göms den av hideBroken tar texten hela bredden. alt är tom
  // eftersom bildtexten står synligt intill.
  if (landmark) {
    return (
      <button {...button}>
        <span className="block md:flex">
          <img
            src={cardSrc(event.image)}
            width="640"
            height="400"
            alt=""
            className="block w-full aspect-[8/5] object-contain bg-[#e2ddd4] md:w-1/2 md:h-auto md:flex-none"
            loading="lazy"
            onError={hideBroken}
          />
          <span className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
            <span className="block text-accent font-bold text-sm mb-1 tracking-wide">{year}</span>
            <span className="block font-semibold text-gray-900 leading-snug text-lg md:text-xl">{event.title}</span>
            <span className="block text-gray-600 text-sm md:text-base mt-1 leading-relaxed">{event.short}</span>
            {todayLine}
            {links}
            {/* Många bilder är tidstypiska, inte av själva händelsen, och licenserna
                kräver namn: därför synlig här. Tre rader: två kapade namnet på
                flera kort vid 393 px. Hela krediten med länk står i rutan. */}
            {credit && (
              <span className="mt-auto block pt-3">
                <span className="line-clamp-3 text-[0.6875rem] leading-snug text-gray-600">{credit}</span>
              </span>
            )}
          </span>
        </span>
      </button>
    )
  }

  return (
    <button {...button}>
      {/* Bara span inuti knappen: en <button> får enligt HTML inte innehålla
          div, p eller rubriker. `block` ger samma layout som förut. Rubriknivån
          gick ändå aldrig fram, en knapps innehåll läses upp som ren text. */}
      {/* Rubrikrad: år + titel + eventuell thumbnail */}
      {/* flex-wrap och min-w-[min(8rem,100%)]: vid förstorad text tog miniatyren nästan
          hela bredden och titeln fick en bokstav per rad; nu hamnar bilden under. */}
      <span className="flex flex-wrap items-start justify-between gap-2">
        <span className="block flex-1 min-w-[min(8rem,100%)]">
          <span className="block text-accent font-bold text-xs mb-1 tracking-wide">
            {year}
          </span>
          <span className={`block font-semibold text-gray-900 leading-snug ${TITLE_SIZE[event.size]}`}>
            {event.title}
          </span>
        </span>

        {/* Thumbnail, visas på large och medium om bild finns. Krediten får
            inte plats synligt vid 64 px, så den ligger som tooltip; den fulla
            bildtexten med källänk står i modalen ett klick bort. */}
        {thumb && event.size !== 'small' && (
          <img
            src={thumb}
            width="64"
            height="64"
            alt=""
            title={credit}
            className="w-16 h-16 object-cover rounded-sm flex-none"
            loading="lazy"
            onError={hideBroken}
          />
        )}
      </span>

      {/* Kort beskrivning, visas ej på small-kort. Hel vid sökning: kapad till två
          rader kunde den dölja just det ord som gav träffen. */}
      {showShort && (
        <span className={`text-gray-500 text-xs mt-1 leading-relaxed ${query.trim() ? 'block' : 'line-clamp-2'}`}>
          {event.short}
        </span>
      )}

      {/* Sökträff som inte syns i texten ovan: meningen ur den långa texten, eller taggen */}
      {hint && (
        <span className="block text-accent text-xs mt-1 italic leading-relaxed">
          {hint}
        </span>
      )}

      {todayLine}

      {/* Länkikoner */}
      {links}
    </button>
  )
}
