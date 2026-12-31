import { thumbSrc, cardSrc, isLandmark, hideBroken } from '../shared'
import { matchHint } from '../search'
import { relation } from '../born'
import { todayFor } from '../today'

export default function EventCard({ event, query = '', born = null, onOpen }) {
  const thumb = event.size !== 'small' && thumbSrc(event.image)
  // Varför är kortet med i sökresultatet? Ledtråden visas bara när sökordet inte
  // redan syns på kortet, alltså när träffen sitter i den långa texten eller i
  // en tagg.
  const hint = query ? matchHint(event, query, `${event.year} ${event.title} ${event.short}`) : null

  const credit = event.imageCredit && [event.imageCredit.caption, event.imageCredit.by].filter(Boolean).join('. ')
  const landmark = isLandmark(event, query)
  const button = {
    id: event.id,
    onClick: () => onOpen(event),
    className: `
        text-left w-full bg-white rounded-lg border border-ink/10 [overflow-wrap:anywhere]
        hover:border-ink/50 transition-colors cursor-pointer ${landmark ? 'overflow-hidden' : 'p-4'}
      `,
  }

  const year = (
    <span className="mb-1.5 block leading-tight text-accent">
      <span className={`font-extrabold tabular-nums ${landmark ? 'text-3xl' : 'text-2xl'}`}>{event.year}</span>
      {born !== null && event.year >= born && <span className="font-semibold">, {relation(event.year, born)}</span>}
    </span>
  )

  // Vad lagen säger nu. Kapas aldrig, och sökningen letar inte här.
  const today = todayFor(event.id)
  const todayLine = today && (
    <span className="mt-3 block border-t border-ink/15 pt-2.5 text-ink">
      <span className="font-bold">I dag:</span> {today.short}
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
            className="block w-full aspect-[8/5] object-contain bg-mat md:w-1/2 md:h-auto md:flex-none"
            loading="lazy"
            onError={hideBroken}
          />
          <span className="flex min-w-0 flex-1 flex-col p-4 md:p-6">
            {year}
            <span className="block text-xl font-bold leading-snug text-ink md:text-2xl">{event.title}</span>
            <span className="mt-1.5 block text-ink/80">{event.short}</span>
            {todayLine}
            {/* Många bilder är tidstypiska, inte av själva händelsen: därför står det
                här vad bilden visar. Fotograf, licens och källa står i rutan. */}
            {event.imageCredit?.caption && (
              <span className="mt-auto block pt-4 text-sm text-ink/70">Bild: {event.imageCredit.caption}</span>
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
      {/* flex-wrap och min-w-[min(8rem,100%)]: vid förstorad text tog miniatyren nästan
          hela bredden och titeln fick en bokstav per rad; nu hamnar bilden under. */}
      <span className="flex flex-wrap items-start justify-between gap-3">
        <span className="block flex-1 min-w-[min(8rem,100%)]">
          {year}
          <span className="block text-lg font-bold leading-snug text-ink">{event.title}</span>
        </span>

        {/* Krediten får inte plats synligt vid 64 px, så den ligger som tooltip; den
            fulla bildtexten med källänk står i modalen ett klick bort. */}
        {thumb && (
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

      <span className="mt-1.5 block text-ink/80">{event.short}</span>

      {/* Sökträff som inte syns i texten ovan: meningen ur den långa texten, eller taggen */}
      {hint && <span className="mt-1.5 block text-accent">{hint}</span>}

      {todayLine}
    </button>
  )
}
