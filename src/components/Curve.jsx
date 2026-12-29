import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import events from '../data/events.json'
import {
  EMPTY, FIRST, GIVEN_UNTIL, KNOTS, LAST, MARKS, SEGMENTS, SOURCES,
  decimal, fill, isComplete, nearestKnot, restore, score, setKnot, valueAt,
} from '../curve'
import { parseBorn } from '../born'
import { kept, keep, back } from '../keep'
import { useReading } from '../reading'
import Modal from './Modal'

const YEARS = [1900, 1920, 1940, 1960, 1980, 2000, 2024]
const REVEAL_SECONDS = 1.2
// Så många år i sidled får fingret glida och ändå flytta samma punkt upp och ner.
const HOLD_YEARS = 3

// Tvingade färger byter textfärgen men inte SVG-linjer. Därför ritas allt med
// currentColor, och gissningen får systemets länkfärg.
const GUESS = 'text-accent forced-colors:text-[LinkText]'
const LINK = 'text-accent underline underline-offset-2 hover:no-underline'
const DETAILS = 'min-h-[44px] cursor-pointer py-3 text-sm text-accent underline underline-offset-2 hover:no-underline'

const given = SEGMENTS[0].filter(([year]) => year <= GIVEN_UNTIL)
const answer = [SEGMENTS[0].filter(([year]) => year >= GIVEN_UNTIL), ...SEGMENTS.slice(1)]
const start = [GIVEN_UNTIL, valueAt(GIVEN_UNTIL)]

function Swatch({ dashed, className }) {
  return (
    <svg width="28" height="8" aria-hidden="true" className={className}>
      <line x1="1" x2="27" y1="4" y2="4" stroke="currentColor" strokeWidth="3" strokeDasharray={dashed ? '6 5' : undefined} />
    </svg>
  )
}

export default function Curve() {
  const [{ guess, revealed }, setState] = useState(() => restore(kept.curve))
  const [drawing, setDrawing] = useState(false)
  const [reading, read] = useReading()
  const title = useRef(null)
  const chart = useRef(null)
  const result = useRef(null)
  const press = useRef(null)
  const setGuess = (next) => setState((s) => ({ ...s, guess: next(s.guess) }))

  // Sparas när fingret lyfts, inte vid varje rörelse: Safari tillåter 100
  // ändringar av historiken per 30 sekunder.
  useEffect(() => {
    if (!drawing) keep({ curve: { guess, revealed } })
  }, [guess, revealed, drawing])

  // Ritytan mäts, så att text och linjer har samma storlek på telefon och
  // dator. Höjden följer skärmen: ritytan går inte att rulla sidan från, och
  // får därför inte fylla en låg skärm. rem följer webbläsarens textstorlek.
  const [{ w, h, rem }, setSize] = useState({ w: 360, h: 300, rem: 1 })
  useLayoutEffect(() => {
    const measure = () => {
      const width = chart.current.clientWidth
      setSize({
        w: width,
        h: Math.round(Math.max(200, Math.min(width < 500 ? 300 : 380, innerHeight * 0.7))),
        rem: parseFloat(getComputedStyle(document.documentElement).fontSize) / 16,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(chart.current)
    return () => observer.disconnect()
  }, [])

  const left = 42 * rem
  const right = w - 18 * rem
  const top = 24 * rem
  const bottom = h - 26 * rem
  const x = (year) => left + ((year - FIRST) / (LAST - FIRST)) * (right - left)
  const y = (value) => bottom - (value / 100) * (bottom - top)
  const path = (points) => points.map(([year, value], i) => `${i ? 'L' : 'M'}${x(year).toFixed(1)} ${y(value).toFixed(1)}`).join('')
  // Får inte alla årtal plats (förstorad text på smal skärm) visas vart tredje.
  const roomy = x(1920) - x(1900) > 38 * rem

  // Läget under fingret i år och procent. Räknas ur ytans mått just nu, så att
  // en vriden skärm mitt i draget inte flyttar det som redan är ritat.
  function at(e) {
    const box = chart.current.getBoundingClientRect()
    const year = FIRST + ((e.clientX - box.left - left) / (right - left)) * (LAST - FIRST)
    const value = ((bottom - (e.clientY - box.top)) / (bottom - top)) * 100
    return { year: Math.min(LAST, Math.max(GIVEN_UNTIL, year)), value: Math.min(100, Math.max(0, value)) }
  }

  function onPointerDown(e) {
    if (e.button !== 0 || press.current) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const point = at(e)
    const knot = nearestKnot(point.year)
    press.current = { id: e.pointerId, point, from: point.year, knot }
    setDrawing(true)
    setGuess((g) => setKnot(g, knot, point.value))
  }

  function onPointerMove(e) {
    const p = press.current
    if (p?.id !== e.pointerId) return
    const from = p.point
    const to = at(e)
    p.point = to
    // Rakt upp eller ner: punkten man tog följer med, fast inget år passerats.
    if (Math.abs(to.year - p.from) > HOLD_YEARS) p.knot = null
    const { knot } = p
    setGuess((g) => fill(knot === null ? g : setKnot(g, knot, to.value), from, to))
  }

  function onPointerEnd(e) {
    const p = press.current
    if (p?.id !== e.pointerId) return
    press.current = null
    // Ett svep som slutar strax före ett år, oftast 2024, räknas dit.
    const last = nearestKnot(p.point.year)
    setGuess((g) => (g[last] === null ? setKnot(g, last, p.point.value) : g))
    setDrawing(false)
  }

  function clear() {
    setState({ guess: EMPTY, revealed: false })
    // Knappen man tryckte på försvinner, så fokus går till rubriken.
    title.current.focus()
  }

  // Bara när besökaren just tryckt på knappen, inte efter en omladdning.
  const asked = useRef(false)
  useEffect(() => {
    if (!revealed || !asked.current) return
    asked.current = false
    result.current.focus({ preventScroll: true })
    chart.current.scrollIntoView({ block: 'nearest' })
  }, [revealed])

  const drawn = guess.filter((value) => value !== null).length
  const complete = isComplete(guess)
  const outcome = revealed ? score(guess) : null
  const born = revealed ? parseBorn(kept.born ?? '', events) : null
  const line = [start, ...KNOTS.map((year, i) => [year, guess[i]]).filter(([, value]) => value !== null)]

  return (
    // detail: andra klicket i ett dubbelklick på "Visa hur det gick" kan träffa
    // "Rita igen", som just hamnat under pekaren.
    <section
      aria-labelledby="kurvan"
      className="mx-auto max-w-2xl [overflow-wrap:anywhere]"
      onClickCapture={(e) => { if (e.detail > 1) e.stopPropagation() }}
    >
      <h2 ref={title} id="kurvan" tabIndex={-1} className="text-center text-xl font-bold text-accent outline-none sm:text-2xl">Rita kurvan</h2>
      <p className="mx-auto mt-1 mb-4 max-w-md text-center text-sm text-ink/70 sm:mt-2 sm:mb-6">
        Så stor andel av löntagarna var med i facket till och med 1920. Dra i diagrammet och rita hur du tror att det gick sedan.
      </p>

      <div className="rounded-2xl bg-white p-3 text-ink shadow-lg ring-1 ring-black/5 sm:p-5 forced-colors:border">
        {revealed && (
          <ul className="mb-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li className="flex items-center gap-2"><Swatch />Så var det</li>
            <li className="flex items-center gap-2"><Swatch dashed className={GUESS} />Din gissning</li>
          </ul>
        )}

        <div ref={chart} className="relative select-none">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            height={h}
            role="img"
            aria-label={revealed
              ? 'Diagram med din gissning och den verkliga kurvan. Värdena står i tabellen under Om siffrorna.'
              : 'Diagram med andelen fackligt anslutna 1900 till 1920. Resten är tomt och väntar på din gissning.'}
            className="block w-full text-xs"
          >
            {!revealed && <rect x={x(GIVEN_UNTIL)} y={top} width={right - x(GIVEN_UNTIL)} height={bottom - top} fill="currentColor" fillOpacity="0.07" className={GUESS} />}

            {[0, 25, 50, 75, 100].map((value) => (
              <g key={value}>
                <line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="currentColor" strokeOpacity={value ? 0.14 : 0.5} />
                <text x={left - 6 * rem} y={y(value)} dy="0.35em" textAnchor="end" fill="currentColor" fillOpacity="0.75">{`${value} %`}</text>
              </g>
            ))}
            {YEARS.filter((_, i) => roomy || i % 3 === 0).map((year) => (
              <text key={year} x={x(year)} y={h - 6 * rem} textAnchor="middle" fill="currentColor" fillOpacity="0.75">{year}</text>
            ))}

            {born !== null && (
              <g>
                <line x1={x(born)} x2={x(born)} y1={top} y2={bottom} stroke="currentColor" strokeOpacity="0.6" />
                <text
                  x={x(born)}
                  y={top - 8 * rem}
                  textAnchor={x(born) > right - 40 * rem ? 'end' : 'middle'}
                  fill="currentColor"
                  className="font-semibold"
                >
                  {`Du föds ${born}`}
                </text>
              </g>
            )}

            <path d={path(given)} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />

            {revealed && answer.map((points) => {
              const from = points[0][0]
              const share = (years) => `${((REVEAL_SECONDS * years) / (LAST - GIVEN_UNTIL)).toFixed(2)}s`
              return (
                <path
                  key={from}
                  d={path(points)}
                  pathLength="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  className="motion-safe:animate-draw"
                  style={{ animationDelay: share(from - GIVEN_UNTIL), animationDuration: share(points.at(-1)[0] - from) }}
                />
              )
            })}

            <g className={GUESS}>
              {drawn === 0 ? (
                <>
                  <line x1={x(GIVEN_UNTIL)} x2={x(GIVEN_UNTIL + 14)} y1={y(start[1])} y2={y(start[1])} stroke="currentColor" strokeWidth="3" strokeDasharray="6 5" />
                  <text x={(x(GIVEN_UNTIL) + right) / 2} y={y(62)} textAnchor="middle" fill="currentColor" className="text-lg font-bold">Rita här</text>
                </>
              ) : (
                <path d={path(line)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 5" strokeLinejoin="round" />
              )}
              {/* Ett år som inte är ritat står som en ihålig punkt på axeln. */}
              {KNOTS.map((year, i) => (
                <circle
                  key={year}
                  cx={x(year)}
                  cy={y(guess[i] ?? 0)}
                  r={revealed ? 3 : 4.5}
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={guess[i] === null ? 'fill-white forced-colors:fill-[Canvas]' : undefined}
                />
              ))}
            </g>

            {revealed && MARKS.map(({ id, year, beside: [dx, dy] }, i) => {
              const cx = x(year) + dx * rem
              const cy = y(valueAt(year)) + dy * rem
              return (
                <g key={id}>
                  {/* Siffran står bredvid kurvan, ibland mitt på gissningen. Strecket visar punkten den gäller. */}
                  <line x1={x(year)} y1={y(valueAt(year))} x2={cx} y2={cy} stroke="currentColor" strokeWidth="1.5" />
                  <circle cx={x(year)} cy={y(valueAt(year))} r={3.5 * rem} fill="currentColor" />
                  <circle cx={cx} cy={cy} r={10 * rem} fill="currentColor" className="stroke-white forced-colors:stroke-[Canvas]" strokeWidth="2" />
                  <text x={cx} y={cy} dy="0.35em" textAnchor="middle" className="fill-white font-bold forced-colors:fill-[Canvas]">{i + 1}</text>
                </g>
              )
            })}
          </svg>

          {/* Ritytan. Bara den stoppar rullningen, resten av sidan rullar som vanligt.
              Med tangentbord och skärmläsare används reglagen under diagrammet. */}
          {!revealed && (
            <div
              data-draw
              aria-hidden="true"
              className="absolute cursor-crosshair touch-none"
              style={{ left: x(GIVEN_UNTIL), top: 0, right: 0, height: h }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
            />
          )}
        </div>

        {revealed && (
          <h3 ref={result} tabIndex={-1} className="mt-3 text-lg font-bold text-ink outline-none">Så gick det</h3>
        )}
        <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {/* Regionen finns från början och bara texten byts, som träffräknaren i Timeline. */}
          <div role="status" className="text-sm text-ink">
            {!revealed && <p>{complete ? 'Alla 11 år är ritade' : `${drawn} av ${KNOTS.length} år ritade`}</p>}
            {revealed && (
              <>
                <p className="text-base">Du låg i snitt <strong>{decimal(outcome.average)} procentenheter</strong> fel.</p>
                <p className="mt-1">
                  {outcome.exact
                    ? 'Du prickade alla år.'
                    : `Längst ifrån: ${outcome.year}. Du trodde ${outcome.guess}\u00a0%, det var ${Math.round(outcome.actual)}\u00a0%.`}
                </p>
                <p className="mt-1">{'I kurvan är det högst 1993: 85\u00a0%. År 2024 var det 69\u00a0%.'}</p>
              </>
            )}
          </div>
          {!revealed && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {drawn > 0 && (
                <button type="button" onClick={clear} className="min-h-[44px] px-2 text-sm text-ink/70 underline underline-offset-2 hover:text-accent">
                  Rensa
                </button>
              )}
              {complete && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawing(false)
                    asked.current = true
                    setState({ guess, revealed: true })
                  }}
                  className="min-h-[44px] rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent/90 forced-colors:border"
                >
                  Visa hur det gick
                </button>
              )}
            </div>
          )}
        </div>

        {revealed && (
          <>
            <ol className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {MARKS.map(({ id, text }, i) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={(e) => {
                      // Safari ger inte en tryckt knapp fokus, och då kom det inte tillbaka hit.
                      e.currentTarget.focus()
                      read(events.find((event) => event.id === id))
                    }}
                    className="flex min-h-[44px] w-full items-center gap-3 py-2 text-left text-sm text-ink hover:text-accent"
                  >
                    <span className="grid h-[1.375rem] w-[1.375rem] flex-none place-items-center rounded-full bg-ink text-xs font-bold text-white forced-colors:border">{i + 1}</span>
                    <span className="min-w-0 underline decoration-ink/30 underline-offset-4">{text}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button type="button" onClick={clear} className="mt-4 min-h-[44px] rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent/90 forced-colors:border">
              Rita igen
            </button>
          </>
        )}

        {/* Samma gissning utan pekare. Sparas när reglaget släpps, som ritandet. */}
        {!revealed && (
          <details
            onPointerDown={() => setDrawing(true)}
            onPointerUp={() => setDrawing(false)}
            onPointerCancel={() => setDrawing(false)}
            onKeyDown={() => setDrawing(true)}
            onKeyUp={() => setDrawing(false)}
            onBlur={() => setDrawing(false)}
          >
            <summary className={DETAILS}>Använd reglage i stället</summary>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {KNOTS.map((year, i) => (
                <div key={year} className="flex flex-wrap items-center gap-x-3 text-sm">
                  <label htmlFor={`ar-${year}`}>{year}<span className="sr-only">, andel i procent</span></label>
                  <input
                    id={`ar-${year}`}
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={guess[i] ?? 50}
                    aria-valuetext={guess[i] === null ? 'inte ritat' : `${guess[i]} procent`}
                    onChange={(e) => setGuess((g) => setKnot(g, i, Number(e.target.value)))}
                    // Reglaget står på 50 från början. Ett tryck just där ger ingen change.
                    onPointerUp={(e) => setGuess((g) => setKnot(g, i, Number(e.target.value)))}
                    className="h-11 min-w-24 flex-1 accent-accent"
                  />
                  <span aria-hidden="true" className="w-[4.5rem] text-right tabular-nums text-ink/70">{guess[i] === null ? 'inte ritat' : `${guess[i]} %`}</span>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>

      <div className="mt-4 text-sm text-ink/70">
        <p>
          Källa: Anders Kjellberg, Lunds universitet (
          {SOURCES.map(({ label, url }, i) => (
            <span key={url}>
              {i > 0 && ', '}
              <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>{label}</a>
            </span>
          ))}
          )
        </p>
        <details>
          <summary className={DETAILS}>Om siffrorna</summary>
          <p className="max-w-prose leading-relaxed">
            Siffrorna är andelen löntagare som är med i facket. Sättet att räkna har ändrats 1963 och mellan 1985 och 1990,
            därför är kurvan bruten där. Från 1990 gäller den anställda 16 till 64 år, utan heltidsstuderande som jobbar vid
            sidan om. Raka linjer mellan utvalda år.
          </p>
          {revealed && (
            <table className="mt-4 tabular-nums text-ink">
              <caption className="pb-1 text-left font-semibold whitespace-nowrap">Andel löntagare med i facket</caption>
              <thead>
                <tr className="border-b border-ink/30">
                  <th scope="col" className="py-1 pr-8 text-left">År</th>
                  <th scope="col" className="py-1 text-right">Andel</th>
                </tr>
              </thead>
              {/* En grupp per sätt att räkna: strecket mellan dem är brottet i kurvan. */}
              {SEGMENTS.map((points) => (
                <tbody key={points[0][0]} className="border-b border-ink/30">
                  {points.map(([year, value]) => (
                    <tr key={year}>
                      <th scope="row" className="py-1 pr-8 text-left font-normal">{year}</th>
                      <td className="py-1 text-right">{decimal(value)} %</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          )}
        </details>
      </div>

      {reading && <Modal event={reading} onClose={back} />}
    </section>
  )
}
