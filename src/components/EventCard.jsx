import { thumbSrc, linkIcon, LINK_LABEL, hideBroken } from '../shared'
import { matchHint } from '../search'
import { relation } from '../born'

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

  return (
    <button
      id={event.id}
      onClick={() => onOpen(event)}
      className={`
        text-left w-full bg-white rounded-lg border border-gray-100 [overflow-wrap:anywhere]
        border-l-accent hover:shadow-lg transition-shadow cursor-pointer
        ${SIZE[event.size]}
      `}
    >
      {/* Bara span inuti knappen: en <button> får enligt HTML inte innehålla
          div, p eller rubriker. `block` ger samma layout som förut. Rubriknivån
          gick ändå aldrig fram, en knapps innehåll läses upp som ren text. */}
      {/* Rubrikrad: år + titel + eventuell thumbnail */}
      {/* flex-wrap och min-w-[min(8rem,100%)]: vid förstorad text tog miniatyren nästan
          hela bredden och titeln fick en bokstav per rad; nu hamnar bilden under. */}
      <span className="flex flex-wrap items-start justify-between gap-2">
        <span className="block flex-1 min-w-[min(8rem,100%)]">
          <span className="block text-accent font-bold text-xs mb-1 tracking-wide">
            {event.year}{born !== null && event.year >= born && `, ${relation(event.year, born)}`}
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
            title={event.imageCredit && [event.imageCredit.caption, event.imageCredit.by].filter(Boolean).join('. ')}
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

      {/* Länkikoner */}
      {hasLinks && (
        <span className="flex items-center gap-2 mt-2">
          {event.links.map((link, i) => (
            <span key={i} title={LINK_LABEL[link.type] || link.type} className="text-sm leading-none">
              {linkIcon(link.type, 'w-3.5 h-3.5')}
            </span>
          ))}
        </span>
      )}
    </button>
  )
}
