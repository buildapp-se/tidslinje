import { useEffect, useRef, useState } from 'react'
import events from '../data/events.json'
import unions from '../data/unions.json'
import { filterEvents, ALL_COUNTRIES } from '../search'
import { eventFromHash } from '../link'
import { parseBorn } from '../born'
import { todayFor } from '../today'
import { placeMarks } from '../unions'
import { EPOCHS } from '../epochs'
import { kept, keep } from '../keep'
import Born from './Born'
import Union from './Union'
import EpochGroup from './EpochGroup'
import Modal from './Modal'


// Värdena måste matcha `country` i events.json, inte etiketten.
const COUNTRIES = [
  { id: ALL_COUNTRIES, label: 'Alla' },
  { id: 'sverige', label: 'Sverige' },
  { id: 'världen', label: 'Världen' },
]

// min-h 44 px: tryckytan på telefon (Fitts, granskningen 2026-09-16)
const CHIP = 'px-3 min-h-[44px] rounded-full text-sm border transition-colors'
// Tvingade färger tar bort bakgrunden, och då såg valt och ovalt filter likadana
// ut. Systemfärgen Highlight är det läget har för valt.
const CHIP_ON = 'bg-accent text-white border-accent forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:border-[Highlight]'
const CHIP_OFF = 'bg-white text-ink/70 border-ink/15 hover:border-accent/50'

export default function Timeline() {
  // Den öppna händelsen står som `#id` i adressen, så att den går att länka
  // till. Sökning och filter gör det inte: de sparas bara i fliken (`keep`).
  const [open, setOpen] = useState(() => eventFromHash(events, location.hash))
  const [query, setQuery] = useState(kept.query ?? '')
  const [country, setCountry] = useState(kept.country ?? ALL_COUNTRIES)
  const [bornText, setBornText] = useState(kept.born ?? '')
  useEffect(() => keep({ query, country, born: bornText }), [query, country, bornText])
  // Förbundet ligger med flit bara här, inte i `keep`, adressen eller någon lagring:
  // facktillhörighet är en känslig personuppgift (GDPR artikel 9) och kursdatorer delas.
  // Valet är därför borta efter en omladdning eller ett besök i en annan vy.
  const [unionId, setUnionId] = useState('')

  const sorted = [...events].sort((a, b) => a.year - b.year)
  const visible = filterEvents(sorted, { query, country })
  const born = parseBorn(bornText, events)
  const union = unions.find((u) => u.id === unionId)
  const marks = placeMarks(visible, born, union)
  const filtering = query.trim() !== '' || country !== ALL_COUNTRIES

  // Bakåt och framåt i webbläsaren (och en hash som skrivs in för hand) ger
  // popstate: adressen avgör då vilken ruta som är öppen.
  // Medan stängningens history.back() är på väg står en ny öppning i kö
  // (`queued`): back() är asynkront, och en pushState före dess popstate blev
  // själv bortbackad, så den nya rutan stängdes direkt (WebKit, 2026-12-09).
  const backing = useRef(false)
  const queued = useRef(null)
  useEffect(() => {
    const sync = () => {
      if (backing.current) {
        backing.current = false
        const next = queued.current
        queued.current = null
        if (next) {
          history.pushState({ ...history.state, modal: true }, '', `#${next.id}`)
          return
        }
      }
      setOpen(eventFromHash(events, location.hash))
    }
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])

  // Kom besökaren in via en direktlänk: rulla till kortet bakom rutan, så att
  // tidslinjen står på rätt ställe när rutan stängs.
  useEffect(() => {
    if (open) document.getElementById(open.id)?.scrollIntoView({ block: 'center' })
  }, [])

  // Att öppna lägger ett steg i historiken, så att bakåtknappen stänger rutan
  // i stället för att lämna sajten.
  const openEvent = (event) => {
    if (backing.current) queued.current = event
    else history.pushState({ ...history.state, modal: true }, '', `#${event.id}`)
    setOpen(event)
  }

  // Stäng: backa över steget vi lade dit. Kom besökaren in via en direktlänk
  // finns inget steg att backa över; då tas bara hashen bort ur adressen.
  const close = () => {
    setOpen(null)
    queued.current = null
    if (backing.current) return
    if (history.state?.modal) {
      backing.current = true
      history.back()
    } else history.replaceState(history.state, '', location.pathname + location.search)
  }

  const clear = () => {
    setQuery('')
    setCountry(ALL_COUNTRIES)
  }

  return (
    <>
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* type="search" ger webbläsarens egen rensknapp och Escape-hantering gratis */}
        <input
          type="search"
          name="sok"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          // Träffarna visas medan man skriver, så Enter (telefonens "Sök") har
          // inget att skicka: den fäller ner tangentbordet, som annars täckte
          // halva skärmen med träffarna under sig.
          enterKeyHint="search"
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
          placeholder="Sök på ord, årtal eller ämne"
          aria-label="Sök i tidslinjen"
          className="w-full min-h-[44px] rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm text-ink placeholder:text-ink/70 focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent sm:max-w-xs"
        />

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrera på område">
          {COUNTRIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCountry(c.id)}
              aria-pressed={country === c.id}
              className={`${CHIP} ${country === c.id ? CHIP_ON : CHIP_OFF}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Antalet visas bara när det säger något, alltså när något är bortfiltrerat.
          Regionen finns alltid och bara texten byts: en status-region som läggs
          in med texten redan i sig läses ofta inte upp, så första träffantalet
          gick förlorat för skärmläsare. */}
      <p className={filtering ? 'mb-3 text-sm text-ink/70' : undefined} role="status">
        {filtering && `${visible.length} av ${events.length} händelser`}
      </p>

      <Born value={bornText} onChange={setBornText} events={sorted} onOpen={openEvent} />
      <Union union={union} onChange={setUnionId} events={sorted} marked={marks.some((m) => m.union)} onOpen={openEvent} />

      {visible.some((e) => todayFor(e.id)) && (
        <p className="mb-10 text-sm text-ink/70">Kort med ”I dag” visar vad lagen säger nu.</p>
      )}

      {EPOCHS.map((epoch) => (
        <EpochGroup
          key={epoch.id}
          epoch={epoch}
          events={visible.filter((e) => e.epoch === epoch.id)}
          query={query}
          born={born}
          marks={marks}
          onOpen={openEvent}
        />
      ))}

      {visible.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-ink/70">Ingen händelse matchar sökningen.</p>
          <button
            type="button"
            onClick={clear}
            className="mt-3 min-h-[44px] px-2 text-sm text-accent underline hover:no-underline"
          >
            Rensa sökning och filter
          </button>
        </div>
      )}

      {/* key: byts händelsen medan rutan är öppen (hashen ändrad för hand) blir
          det en ny ruta, så att kvittot "Länken är kopierad" inte följer med. */}
      {open && <Modal key={open.id} event={open} onClose={close} />}
    </>
  )
}
