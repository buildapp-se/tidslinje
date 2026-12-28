import { useEffect, useRef, useState } from 'react'
import events from '../data/events.json'
import { ROUNDS, newGame, place, slotLabel, verdict } from '../game'
import { EPOCHS } from '../epochs'
import { thumbSrc, hideBroken } from '../shared'
import { kept, keep, back } from '../keep'
import Modal from './Modal'

// Så långt måste fingret röra sig innan ett tryck blir ett drag.
const DRAG_THRESHOLD = 6
// Kanter där sidan rullar av sig själv medan man drar. Överkanten räknas från
// den klistrade panelens underkant, eftersom panelen täcker toppen av sidan.
const EDGE = 80
const MAX_SPEED = 22

// Tio prickar: grå för kvar, grön för rätt, röd för fel. På färgad panel:
// fylld för rätt, ihålig för fel, så att de skiljs åt utan färg.
function Pips({ results, onColor = false }) {
  return (
    <ol className="flex gap-1 sm:gap-1.5" aria-hidden="true">
      {Array.from({ length: ROUNDS }, (_, i) => (
        <li
          key={i}
          className={`h-2 w-2 rounded-full transition-colors ${
            onColor
              ? results[i] === true ? 'bg-white' : results[i] === false ? 'ring-2 ring-white ring-inset' : 'bg-black/20'
              : results[i] === true ? 'bg-green-600' : results[i] === false ? 'bg-accent' : 'bg-ink/15'
          }`}
        />
      ))}
    </ol>
  )
}

function Card({ event, year, tone = 'plain', className = '' }) {
  const thumb = thumbSrc(event.image)
  const TONE = {
    plain: 'border-gray-100 bg-white',
    right: 'border-green-600 bg-green-50 ring-2 ring-green-600 motion-safe:animate-pop',
    wrong: 'border-accent bg-red-50 ring-2 ring-accent motion-safe:animate-shake',
  }
  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-xl border px-3 py-2.5 shadow-xs ${TONE[tone]} ${className}`}>
      <span
        className={`w-12 flex-none text-center text-sm font-bold tabular-nums ${tone === 'right' ? 'text-green-800' : 'text-accent'}`}
      >
        {year}
      </span>
      <span className="min-w-[min(8rem,100%)] flex-1 text-sm leading-snug text-gray-900 hyphens-auto [overflow-wrap:anywhere]">{event.title}</span>
      {thumb && <img src={thumb} width="40" height="40" alt="" className="h-10 w-10 flex-none rounded-md object-cover" loading="lazy" onError={hideBroken} />}
    </div>
  )
}

// Korten radbryts (flex-wrap, titeln minst 8rem): vid förstorad text fick
// titeln annars en stavelse per rad bredvid årtal och bild.

// Kortet på hand: samma uppställning som tidslinjens kort men med ett "?" där
// årtalet brukar stå, så att det syns vad som saknas och var det ska in.
function HandCard({ event, titleRef, className = '' }) {
  const thumb = thumbSrc(event.image)
  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-xl border-2 border-accent bg-white p-2.5 ${className}`}>
      <span aria-hidden="true" className="grid flex-none grid-cols-2 gap-0.5 text-accent/60">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-current" />
        ))}
      </span>
      <span
        aria-hidden="true"
        className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-accent text-lg font-bold text-white"
      >
        ?
      </span>
      <h3 ref={titleRef} tabIndex={-1} className="min-w-[min(8rem,100%)] flex-1 font-semibold leading-snug text-gray-900 outline-none hyphens-auto [overflow-wrap:anywhere]">
        {event.title}
      </h3>
      {thumb && (
        <img
          src={thumb}
          width="64"
          height="64"
          alt=""
          draggable="false"
          onError={hideBroken}
          className="h-12 w-12 flex-none rounded-lg object-cover sm:h-16 sm:w-16"
        />
      )}
    </div>
  )
}

const readingNow = () => events.find((e) => e.id === history.state?.reading) ?? null

export default function Game() {
  // En påbörjad omgång fortsätter där den var, även efter en omladdning.
  const [game, setGame] = useState(() => kept.round?.game ?? newGame(events))
  const [revealing, setRevealing] = useState(kept.round?.revealing ?? false)
  // Vald epok ('' är alla).
  const [epoch, setEpoch] = useState(kept.round?.epoch ?? '')
  useEffect(() => keep({ round: { game, revealing, epoch } }), [game, revealing, epoch])
  // Händelsen som läses i rutan, om någon. Rutan är ett steg i historiken, så
  // att bakåtknappen stänger den och inte hela spelet.
  const [reading, setReading] = useState(readingNow)
  useEffect(() => {
    const sync = () => setReading(readingNow())
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])
  const read = (event) => {
    history.pushState({ ...history.state, reading: event.id }, '')
    setReading(event)
  }
  // drag: var kortet hålls (x, y), greppunkten i kortet och vilken plats som är vald.
  const [drag, setDrag] = useState(null)
  const press = useRef(null)
  const list = useRef(null)
  const panel = useRef(null)
  const items = useRef([])
  const nextButton = useRef(null)
  const handTitle = useRef(null)
  const result = useRef(null)
  // Sant när spelaren har gjort något. Fokus flyttas bara då, inte vid start.
  const touched = useRef(revealing)

  const { timeline, deck, score, results, missed, last } = game
  const current = revealing ? null : deck[0]
  const finished = !revealing && deck.length === 0
  const played = results.length

  // Platsen under fingret: antal kort vars mitt ligger ovanför. Tillbaka över
  // panelen, eller långt vid sidan, finns ingen plats: kortet åker tillbaka.
  // Under sista kortet räknas som sist, så att man kan släppa i luften där.
  function slotAt(x, y) {
    const box = list.current?.getBoundingClientRect()
    const top = panel.current?.getBoundingClientRect().bottom ?? 0
    if (!box || y < top || x < box.left - 80 || x > box.right + 80) return null
    return items.current
      .slice(0, timeline.length)
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.top + r.height / 2 < y
      }).length
  }

  function commit(index) {
    touched.current = true
    // Läggs kortet med tangentbordet medan musknappen är nere kommer släppet aldrig hit,
    // och nästa kort följde musen utan att någon höll i det.
    press.current = null
    const next = place(game, index)
    setGame(next)
    setRevealing(true)
    navigator.vibrate?.(next.last.ok ? 25 : [70, 50, 70])
  }

  function onPointerDown(e) {
    // Fingret som tog kortet behåller det: ett andra som nuddade det och lyftes släppte
    // det annars. Inte bara isPrimary, för då låste en tumme som vilar på skärmen draget.
    if (e.button !== 0 || (press.current && !e.isPrimary)) return
    const r = e.currentTarget.getBoundingClientRect()
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, w: r.width }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e) {
    const p = press.current
    if (p?.id !== e.pointerId) return
    if (!drag && Math.hypot(e.clientX - p.x, e.clientY - p.y) < DRAG_THRESHOLD) return
    setDrag({ ...p, x: e.clientX, y: e.clientY, slot: slotAt(e.clientX, e.clientY) })
  }

  function onPointerUp(e) {
    if (press.current?.id !== e.pointerId) return
    press.current = null
    if (drag?.slot != null) commit(drag.slot)
    setDrag(null)
  }

  function onPointerCancel(e) {
    if (press.current?.id !== e.pointerId) return
    press.current = null
    setDrag(null)
  }

  // Rulla sidan när kortet hålls nära över- eller underkanten, så att en lång
  // tidslinje går att nå i mobilen utan att släppa kortet.
  const dragging = drag !== null
  const pointer = useRef(null)
  pointer.current = drag
  useEffect(() => {
    if (!dragging) return
    let frame
    const tick = () => {
      const d = pointer.current
      if (d) {
        const top = (panel.current?.getBoundingClientRect().bottom ?? 0) + EDGE
        const bottom = innerHeight - EDGE
        const raw = d.y < top ? -(top - d.y) / 3 : d.y > bottom ? (d.y - bottom) / 3 : 0
        const speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, raw))
        if (speed) {
          scrollBy(0, speed)
          setDrag((cur) => cur && { ...cur, slot: slotAt(cur.x, cur.y) })
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [dragging])

  // På låga skärmar (iPhone SE, telefon på tvären, förstorad text) är panelen
  // inte klistrad, och då låg svaret och nästa kort ovanför skärmen efter ett
  // tryck längre ner i tidslinjen. Rulla upp till panelen i så fall.
  function showLoosePanel() {
    if (getComputedStyle(panel.current).position === 'sticky') return false
    panel.current.scrollIntoView({ block: 'start' })
    return true
  }

  // Efter ett fel: se till att både felet och facit syns under panelen, även
  // i en lång tidslinje. Får de inte plats båda två vinner facit.
  // Tangentbord: nästa-knappen får fokus, så Enter går vidare.
  useEffect(() => {
    if (!revealing) return
    nextButton.current?.focus({ preventScroll: true })
    if (showLoosePanel()) return
    const marks = [...(list.current?.querySelectorAll('[data-mark]') ?? [])].map((el) => el.getBoundingClientRect())
    if (!marks.length) return
    const view = (panel.current?.getBoundingClientRect().bottom ?? 0) + 8
    const top = Math.min(...marks.map((r) => r.top))
    const bottom = Math.max(...marks.map((r) => r.bottom))
    if (top >= view && bottom <= innerHeight) return
    const room = innerHeight - view
    const answerTop = list.current.querySelector('[data-mark="answer"]').getBoundingClientRect().top
    const dy = bottom - top <= room ? (top + bottom) / 2 - (view + room / 2) : answerTop - view
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollBy({ top: dy, behavior: still ? 'auto' : 'smooth' })
  }, [revealing])

  // Nästa kort (även efter "Spela igen"): fokus på kortets titel, så att
  // skärmläsaren läser det och Tab går vidare till platserna. Efter sista kortet
  // på resultatet, annars hamnade fokus på body när knappen försvann. Inte vid
  // start, då ska sidan inte hoppa.
  useEffect(() => {
    // Inte när epoken byts med tangentbordet: då ska fokus stå kvar i listan.
    if (document.activeElement?.tagName === 'SELECT') return
    if (revealing || !touched.current) return
    ;(handTitle.current ?? result.current)?.focus({ preventScroll: true })
    showLoosePanel()
  }, [revealing, game])

  // Ny omgång med korten ur vald epok, eller ur alla.
  function restart(from = epoch) {
    setEpoch(from)
    setGame(newGame(from ? events.filter((e) => e.epoch === from) : events))
    setRevealing(false)
  }

  // Tidslinjen med det som ska in mellan korten: tryckplatser, släppmarkör
  // under drag, och facit under återkopplingen.
  const between = (i) => {
    if (dragging) {
      return drag.slot === i ? (
        <li key={`drop-${i}`} aria-hidden="true">
          <div className="flex min-h-[56px] items-center justify-center rounded-xl border-2 border-dashed border-accent bg-accent/10 text-sm font-semibold text-accent motion-safe:animate-pop">
            Släpp här
          </div>
        </li>
      ) : null
    }
    if (current) {
      return (
        <li key={`slot-${i}`}>
          <button
            type="button"
            // detail: andra klicket i ett dubbelklick på "Nästa kort" kan träffa en plats
            // som just hamnat under pekaren, och kortet lades då utan att spelaren valt.
            onClick={(e) => { if (e.detail < 2) commit(i) }}
            className="group flex min-h-[44px] w-full items-center gap-2 rounded-xl text-xs font-medium text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="h-px flex-1 border-t border-dashed border-accent/40 group-hover:border-accent" />
            <span className="rounded-full border border-dashed border-accent/50 bg-white px-3 py-1 group-hover:border-solid group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              {/* En enda text: på en sida som webbläsaren översatt stod annars förra
                  epokens årtal kvar när epoken byttes. */}
              {`+ ${slotLabel(timeline, i)}`}
            </span>
            <span className="h-px flex-1 border-t border-dashed border-accent/40 group-hover:border-accent" />
          </button>
        </li>
      )
    }
    if (revealing && !last.ok) {
      const out = []
      if (last.index === i)
        out.push(
          <li key={`wrong-${i}`} data-mark>
            <Card event={last.card} year="✕" tone="wrong" />
            <p className="mt-1 text-center text-xs font-semibold text-accent">Du lade den här</p>
          </li>,
        )
      if (last.right === i)
        out.push(
          <li key={`right-${i}`} data-mark="answer">
            <Card event={last.card} year={last.card.year} tone="right" className="border-dashed" />
            <p className="mt-1 text-center text-xs font-semibold text-green-800">Hit hörde den</p>
          </li>,
        )
      return out
    }
    return null
  }

  return (
    <section aria-label="Spel: lägg korten i ordning" className="mx-auto max-w-md">
      <h2 className="text-center text-xl font-bold text-accent sm:text-2xl">Lägg kortet rätt</h2>
      <p className="mt-1 mb-4 text-center text-sm text-ink/70 sm:mt-2 sm:mb-6">
        Dra kortet till rätt år i tidslinjen, eller tryck på en plats.
      </p>

      {/* Epokvalet finns före första kortet och efter omgången, inte mitt i:
          ett byte delar ut nya kort, och ska inte kunna nolla en påbörjad omgång. */}
      {finished || played === 0 ? (
        <label className="mb-4 flex flex-wrap items-center justify-center gap-2 text-sm text-ink/70">
          Spela med
          <select
            name="epok"
            value={epoch}
            onChange={(e) => restart(e.target.value)}
            className="min-h-[44px] max-w-full rounded-lg border border-ink/15 bg-white px-2 text-sm text-ink focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent"
          >
            <option value="">Alla epoker</option>
            {EPOCHS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.title} ({e.years})
              </option>
            ))}
          </select>
        </label>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (!confirm('Vill du börja om? Omgången du spelar försvinner.')) return
            touched.current = true
            restart()
          }}
          className="mx-auto mb-4 block min-h-[44px] px-2 text-sm text-ink/70 underline underline-offset-2 hover:text-accent"
        >
          Börja om
        </button>
      )}

      {/* Klistrad bara när skärmen rymmer den. Vid förstorad text (36em följer
          webbläsarens textstorlek) blev panelen högre än skärmen och dolde
          platserna den pekar på.
          detail: andra klicket i ett dubbelklick kan träffa en knapp som just hamnat
          under pekaren. En plats hoppade då över svaret, "Se resultatet" öppnade ett kort. */}
      <div ref={panel} onClickCapture={(e) => { if (e.detail > 1) e.stopPropagation() }} className="top-2 z-20 mb-4 [@media(min-height:36em)]:sticky">
        {/* Återkopplingen ligger i en status-region så att skärmläsare får facit
            utan att fokus flyttas. */}
        <div role="status" className="sr-only">
          {revealing && `${last.ok ? 'Rätt' : 'Fel'}: ${last.card.title} var ${last.card.year}.`}
        </div>

        {current && (
          <div className="rounded-2xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-ink/70">
              <span>
                Kort {played + 1} av {ROUNDS} · {score} rätt
              </span>
              <Pips results={results} />
            </div>
            <div
              data-hand
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
              className={`cursor-grab touch-none select-none rounded-xl transition duration-150 active:cursor-grabbing motion-safe:hover:-translate-y-0.5 hover:shadow-md ${
                dragging ? 'opacity-30' : ''
              }`}
            >
              {/* key: hideBroken döljer själva bildelementet, så ett nytt kort
                  (epokbyte) måste få ett eget, annars förblir dess bild dold. */}
              <HandCard key={current.id} event={current} titleRef={handTitle} className="bg-cream/40" />
            </div>
            {/* Under draget säger raden var kortet hamnar, eftersom fingret och
                kortet täcker själva släppmarkören. */}
            <p
              aria-hidden={dragging}
              className={`mt-2 text-center text-sm ${dragging && drag.slot != null ? 'font-semibold text-accent' : 'text-ink/70'}`}
            >
              {!dragging
                ? 'Håll i kortet och dra det ner i tidslinjen ↓'
                : drag.slot == null
                  ? 'Släpp här för att ångra'
                  : `Släpp: ${slotLabel(timeline, drag.slot).toLowerCase()}`}
            </p>
          </div>
        )}

        {revealing && (
          <div
            className={`rounded-2xl p-4 text-white shadow-lg ring-1 motion-safe:animate-pop ${
              last.ok ? 'bg-green-700 ring-green-800' : 'bg-accent ring-black/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`grid h-11 w-11 flex-none place-items-center rounded-full bg-white text-2xl font-bold ${
                  last.ok ? 'text-green-700' : 'text-accent'
                }`}
              >
                {last.ok ? '✓' : '✕'}
              </span>
              <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <p className="text-lg font-bold">{last.ok ? 'Rätt!' : 'Inte riktigt'}</p>
                <p className="text-sm text-white">
                  {last.card.title} var <strong>{last.card.year}</strong>
                  {last.ok ? '.' : `, alltså ${slotLabel(timeline, last.right).toLowerCase()}.`}
                </p>
                <p className="text-xs text-white/90">
                  {last.ok ? 'Kortet stannar i tidslinjen.' : 'Kortet läggs åt sidan.'}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <Pips results={results} onColor />
              <button
                type="button"
                onClick={() => read(last.card)}
                className="min-h-[44px] flex-none text-sm font-semibold text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Läs mer
              </button>
              <button
                ref={nextButton}
                type="button"
                onClick={() => setRevealing(false)}
                // Hålls Enter nere på en plats upprepas tangenten här, och svaret hann inte synas.
                onKeyDown={(e) => { if (e.repeat) e.preventDefault() }}
                className="min-h-[44px] flex-none whitespace-nowrap rounded-full bg-white px-4 text-sm font-semibold text-gray-900 shadow-sm hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {deck.length ? 'Nästa kort →' : 'Se resultatet →'}
              </button>
            </div>
          </div>
        )}

        {finished && (
          <div ref={result} tabIndex={-1} className="rounded-2xl bg-white p-6 text-center shadow-lg ring-1 ring-black/5 outline-none motion-safe:animate-pop">
            <p className="text-4xl font-bold text-accent tabular-nums">
              {score}/{ROUNDS}
            </p>
            <p className="mt-1 font-semibold text-gray-900 [overflow-wrap:anywhere]">{verdict(score)}</p>
            <div className="mt-3 flex justify-center">
              <Pips results={results} />
            </div>
            {/* Ett fel svar blir en väg in: varje missat kort öppnar händelsens ruta. */}
            {missed.length > 0 && (
              <div className="mt-4 text-left">
                <h3 className="text-sm font-semibold text-gray-900">Korten du missade</h3>
                <ul className="mt-1">
                  {missed.map((event) => (
                    <li key={event.id}>
                      <button
                        type="button"
                        onClick={() => read(event)}
                        className="flex min-h-[44px] w-full items-center gap-3 text-left text-sm text-gray-900 hover:text-accent [overflow-wrap:anywhere]"
                      >
                        <span className="w-10 flex-none font-bold text-accent tabular-nums">{event.year}</span>
                        <span className="flex-1 underline underline-offset-2">{event.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button
              type="button"
              onClick={() => restart()}
              className="mt-4 min-h-[44px] rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent/90"
            >
              Spela igen
            </button>
          </div>
        )}
      </div>

      <ol ref={list} className="relative space-y-2 pb-24">
        {timeline.map((event, i) => [
          between(i),
          <li key={event.id} data-year={event.year} ref={(el) => (items.current[i] = el)}>
            <Card
              event={event}
              year={event.year}
              tone={revealing && last.ok && last.card.id === event.id ? 'right' : 'plain'}
            />
          </li>,
        ])}
        {between(timeline.length)}
      </ol>

      {/* Kortet som följer fingret. Det riktiga kortet ligger kvar, nedtonat,
          och håller i pekaren så att drag fortsätter även utanför det. Över en plats
          låser det sig i tidslinjens spalt, så att det ligger där det landar. */}
      {dragging && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50"
          style={{
            left: drag.slot == null ? drag.x - drag.ox : list.current.getBoundingClientRect().left,
            top: drag.y - drag.oy,
            width: drag.slot == null ? drag.w : list.current.offsetWidth,
            transform: `rotate(${drag.slot == null ? -4 : -1.5}deg) scale(1.04)`,
          }}
        >
          <HandCard event={deck[0]} className="shadow-2xl" />
        </div>
      )}

      {reading && <Modal event={reading} onClose={back} />}
    </section>
  )
}
