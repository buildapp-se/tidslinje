import { useEffect, useRef, useState } from 'react'
import { imgSrc, linkIcon, linkLabel } from '../shared'
import { eventUrl } from '../link'
import { dateText, todayFor } from '../today'

// Det som går att nå med Tab inne i dialogen.
const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function Modal({ event, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  // onClose skickas in som ny funktion vid varje rendering av Timeline. Via en
  // ref körs effekten nedan bara en gång per öppning, så fokus inte flyttas om.
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  // Började trycket på den mörka ytan? Ett klick räknas dit även när man markerar
  // text i rutan och släpper utanför, och då ska rutan stå kvar.
  const pressedOutside = useRef(false)

  useEffect(() => {
    // Fokus tillbaka till kortet som öppnade dialogen när den stängs, annars
    // hamnar tangentbordsanvändaren högst upp på sidan (WCAG 2.4.3).
    // Kom besökaren in via en direktlänk har inget kort fokus (det är body);
    // då är händelsens eget kort i tidslinjen det naturliga stället att landa.
    const opener = document.activeElement === document.body
      ? document.getElementById(event.id)
      : document.activeElement
    const handler = (e) => {
      if (e.key === 'Escape') { onCloseRef.current(); return }
      if (e.key !== 'Tab' || !panelRef.current) return
      // Fokusfälla: Tab från sista länken går till stängknappen och Skift+Tab
      // från stängknappen till sista länken, i stället för ut till korten bakom.
      const items = [...panelRef.current.querySelectorAll(FOCUSABLE)]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const inside = panelRef.current.contains(document.activeElement)
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault(); last.focus()
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault(); first.focus()
      }
    }
    document.addEventListener('keydown', handler)
    closeRef.current?.focus()
    // Rullningslisten försvinner med overflow: hidden. Dess bredd blir marginal,
    // annars hoppar sidan i sidled (Windows, 15 px bred list).
    const { overflow, paddingRight } = document.body.style
    document.body.style.paddingRight = `${innerWidth - document.documentElement.clientWidth}px`
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      Object.assign(document.body.style, { overflow, paddingRight })
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  // Kvitto på kopieringen, visas i knappen tills rutan stängs.
  const [copied, setCopied] = useState('')
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(eventUrl(location.href, event.id))
      setCopied('Länken är kopierad')
    } catch {
      // Urklipp kräver https och kan nekas av webbläsaren.
      setCopied('Kunde inte kopiera länken')
    }
  }

  const imgUrl = imgSrc(event.image)
  // En bild som inte kan laddas (nätet borta under besöket) tar figuren med
  // sig: annars en 208 px tom yta med trasig-bild-ikon och en bildtext till en
  // bild som inte syns. Modal har key={event.id}, så läget nollas per händelse.
  const [imgFailed, setImgFailed] = useState(false)
  const credit = event.imageCredit
  const today = todayFor(event.id)

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onPointerDown={(e) => { pressedOutside.current = e.target === e.currentTarget }}
      // detail: andra klicket i ett dubbelklick på ett kort hamnar här och stängde rutan direkt.
      onClick={(e) => { if (pressedOutside.current && e.detail < 2) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
    >
      <div
        ref={panelRef}
        className="bg-white max-w-xl w-full rounded-lg shadow-2xl max-h-[85vh] overflow-y-auto [overflow-wrap:anywhere]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Långa sammansatta ord bryts: vid förstorad text på en
            smal telefon sköt de annars texten och stängknappen utanför rutan. */}
        {/* Stor bild högst upp, visas bara om bild finns.
            Bildtexten är inte pynt: bilderna är hämtade från Wikimedia
            Commons och licenserna kräver att upphovsmannen namnges. Flera av
            bilderna är dessutom tidstypiska illustrationer snarare än foton
            av själva händelsen, och då behöver läsaren veta vad hen ser.
            Hela bilden visas, som på korten: beskuren tappade porträtten hjässa eller haka.
            Ytan har fast mått, så texten står still när bilden kommer. */}
        {imgUrl && !imgFailed && (
          <figure className="m-0">
            <img
              src={imgUrl}
              alt={credit?.caption || event.title}
              onError={() => setImgFailed(true)}
              className="block w-full aspect-[3/2] max-h-[max(13rem,40vh)] object-contain bg-mat rounded-t-lg"
            />
            {credit && (
              <figcaption className="px-6 pt-2 text-sm text-ink/70 leading-snug">
                {credit.caption && <span>{credit.caption}. </span>}
                <a
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-accent"
                >
                  {credit.by}
                </a>
              </figcaption>
            )}
          </figure>
        )}

        <div className="p-6">
          {/* Huvud: år + titel + stängknapp */}
          <div className="flex justify-between items-start mb-5">
            <div className="min-w-0">
              <span className="text-accent text-2xl leading-tight font-extrabold tabular-nums">
                {event.year}
              </span>
              <h2 className="text-2xl font-bold text-ink mt-1 leading-tight hyphens-auto">
                {event.title}
              </h2>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Stäng"
              className="flex-none inline-flex items-center justify-center w-11 h-11 -mr-3 -mt-2 ml-1 rounded-full text-ink/70 hover:text-ink hover:bg-ink/10 text-xl leading-none"
            >
              ✕
            </button>
          </div>

          {/* Lång beskrivning */}
          <p className="text-ink/85 leading-relaxed">{event.long}</p>

          {/* Vad lagen säger nu, med paragrafen som källa. */}
          {today && (
            <section className="mt-5 rounded-lg bg-cream px-4 pt-3 pb-2 forced-colors:border">
              <h3 className="font-bold text-ink">I dag</h3>
              <p className="mt-1 leading-relaxed text-ink">{today.long}</p>
              <a
                href={today.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center font-semibold text-accent underline underline-offset-2 hover:no-underline"
              >
                {today.law}
              </a>
              <p className="pb-1 text-sm text-ink/70">Kontrollerat {dateText(today.checked)}</p>
            </section>
          )}

          {/* Källorna, och sist en knapp som kopierar adressen till just den här händelsen. */}
          <div className="flex flex-wrap gap-x-5 mt-6 pt-2 border-t border-ink/15">
            {event.links?.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 min-h-[44px] text-ink underline decoration-ink/30 underline-offset-4 hover:text-accent transition-colors"
              >
                {linkIcon(link, 'w-[18px] h-[18px] flex-none')}
                <span>{linkLabel(link)}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={copyLink}
              className="ml-auto min-h-[44px] text-ink/70 underline underline-offset-2 hover:text-accent transition-colors"
            >
              <span aria-live="polite">{copied || 'Kopiera länk'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
