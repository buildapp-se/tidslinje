import { useRef, useState } from 'react'
import events from '../data/events.json'
import {
  SOURCES, STEPS, comma, compare, describe, parseDays, parseHours, parseOwn, stepHoliday, stepTotal, stepYear, weekHours,
} from '../worktime'
import { back } from '../keep'
import { useReading } from '../reading'
import { useChartSize } from '../chartSize'
import Modal from './Modal'

// Som i Curve: allt ritas med currentColor, som följer tvingade färger, och
// det egna året får systemets länkfärg.
const OWN = 'text-accent forced-colors:text-[LinkText]'
const LINK = 'text-accent underline underline-offset-2 hover:no-underline'
const DETAILS = 'min-h-[44px] cursor-pointer py-3 text-sm text-accent underline underline-offset-2 hover:no-underline'
const STEP_BUTTON = 'min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent hover:bg-accent hover:text-white aria-disabled:cursor-default aria-disabled:border-ink/20 aria-disabled:bg-transparent aria-disabled:text-ink/60 forced-colors:aria-disabled:text-[GrayText]'

const FIRST = STEPS[0]

function Field({ id, label, value, onChange, valid, inputMode, error }) {
  // Ett halvskrivet tal är inget fel förrän besökaren lämnar fältet (eller trycker Enter).
  const [left, setLeft] = useState(true)
  const invalid = left && !valid
  return (
    // Fast bredd och två reserverade rader: felet visas när fältet lämnas, och får inte flytta det man just klickar på.
    <div className="w-[8.5rem]">
      <label htmlFor={id} className="block text-sm font-semibold text-ink">{label}</label>
      <input
        id={id}
        type="text"
        inputMode={inputMode}
        maxLength={5}
        autoComplete="off"
        value={value}
        onChange={(e) => {
          setLeft(false)
          onChange(e.target.value)
        }}
        onBlur={() => setLeft(true)}
        enterKeyHint="done"
        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
        aria-invalid={invalid}
        aria-describedby={`${id}-fel`}
        className="mt-1 min-h-[44px] w-[7.5rem] rounded-lg border border-ink/40 bg-white px-3 py-2 text-ink tabular-nums focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent"
      />
      <p id={`${id}-fel`} role="status" className="min-h-10 text-sm text-accent">{invalid && error}</p>
    </div>
  )
}

export default function Worktime() {
  // Varken steget eller det egna året sparas i historiken (keep.js): integritet.html
  // räknar upp det som ligger kvar i fliken.
  const [index, setIndex] = useState(0)
  const [hoursText, setHours] = useState('40')
  const [daysText, setDays] = useState('25')
  const [reading, read] = useReading()
  const chart = useRef(null)
  // På en låg skärm ska rubrik, diagram och reglage synas samtidigt.
  const { w, h, rem } = useChartSize(chart, (width) => (width < 500 ? 230 : Math.max(180, Math.min(340, innerHeight - 512))))

  const step = STEPS[index]
  const own = parseOwn(hoursText, daysText)
  // Skalan är densamma för alla steg. Bara ett eget år över 60 timmar höjer den, annars syntes det inte.
  const max = own?.hours > 60 ? 80 : 60

  const left = 26 * rem
  const right = w - 2
  const top = 26 * rem
  const bottom = h - 26 * rem
  const week = (right - left) / 52
  const x = (i) => left + i * week
  const y = (hours) => bottom - (hours / max) * (bottom - top)
  // Med förstorad text på smal skärm får bara veckans nummer plats bredvid "ledig".
  const roomy = right - left > 200 * rem
  const ownLine = own && weekHours(own.hours, own.weeks)
    .map((hours, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(hours).toFixed(1)}H${x(i + 1).toFixed(1)}`)
    .join('')

  const eventButton = (id) => {
    const event = events.find((e) => e.id === id)
    return (
      <button
        type="button"
        onClick={(e) => {
          // Safari ger inte en tryckt knapp fokus, och då kom det inte tillbaka hit.
          e.currentTarget.focus()
          read(event)
        }}
        className={`min-h-[44px] text-left ${LINK}`}
      >
        {event.title}
      </button>
    )
  }

  const stepButton = (label, next) => {
    const end = !STEPS[next]
    return (
      // aria-disabled och inte disabled: en avstängd knapp tappar tangentbordets fokus.
      <button type="button" aria-disabled={end} onClick={() => { if (!end) setIndex(next) }} className={STEP_BUTTON}>{label}</button>
    )
  }

  return (
    <section aria-labelledby="arbetsaret" className="mx-auto max-w-2xl [overflow-wrap:anywhere]">
      <h2 id="arbetsaret" className="text-center text-xl font-bold text-accent sm:text-2xl">Arbetsåret</h2>
      <p className="mx-auto mt-1 mb-4 max-w-md text-center text-sm text-ink/70 sm:max-w-none">
        Varje stapel är en vecka, högre stapel är fler timmar på jobbet. Dra i reglaget och se året krympa.
      </p>

      <div className="rounded-2xl bg-white p-3 text-ink shadow-lg ring-1 ring-black/5 sm:px-5 sm:py-4 forced-colors:border">
        {/* Alltid lika många rader, så att "Nästa" ligger kvar under fingret. */}
        <div role="status" className="flex flex-wrap items-start justify-between gap-x-4">
          <p>
            <span className="block text-2xl leading-9 font-bold sm:text-3xl sm:leading-10">
              {step.approx && <span className="text-base leading-none font-normal">omkring </span>}{step.year}
            </span>{' '}
            <span className="block text-sm sm:inline sm:text-base">{step.approx && 'omkring '}{comma(step.hours)} timmar i veckan<span className="max-sm:sr-only">, </span></span>
            <span className="block text-sm sm:inline sm:text-base">{stepHoliday(step)}</span>
          </p>{' '}
          <p className="text-right">
            <span className="block text-3xl leading-9 font-bold tabular-nums sm:text-4xl sm:leading-10">
              {step.approx && <span className="text-base leading-none font-normal">omkring </span>}{stepTotal(step)}
            </span>{' '}
            <span className="block text-sm sm:text-base">timmar på ett år</span>
          </p>
        </div>

        <ul className="mt-2 mb-1 flex flex-wrap justify-end gap-x-5 text-xs">
          <li className="flex items-center gap-2">
            <svg width="18" height="12" aria-hidden="true">
              <rect x="1" y="1" width="16" height="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.55" />
            </svg>
            omkring 1915
          </li>
          {own && (
            <li className="flex items-center gap-2">
              <svg width="28" height="8" aria-hidden="true" className={OWN}>
                <line x1="1" x2="27" y1="4" y2="4" stroke="currentColor" strokeWidth="3" strokeDasharray="6 3" />
              </svg>
              Ditt år
            </li>
          )}
        </ul>
        <div ref={chart}>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            height={h}
            role="img"
            aria-label={`Diagram med årets 52 veckor. ${describe(step)}.${own ? ` Ditt år är inritat: ${comma(own.hours)} timmar i veckan, ${daysText.trim()} semesterdagar.` : ''}`}
            className="block w-full text-xs"
          >
            {/* 1915 års nivå ligger kvar bakom, så att det som försvunnit syns. */}
            <rect x={left} y={y(FIRST.hours)} width={right - left} height={bottom - y(FIRST.hours)} fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.55" />
            <text x="0" y={top - 12 * rem} fill="currentColor" fillOpacity="0.75">timmar</text>

            {Array.from({ length: max / 20 + 1 }, (_, i) => i * 20).map((hours) => (
              <g key={hours}>
                <line x1={left} x2={right} y1={y(hours)} y2={y(hours)} stroke="currentColor" strokeOpacity={hours ? 0.14 : 0.6} />
                <text x={left - 6 * rem} y={y(hours)} dy="0.35em" textAnchor="end" fill="currentColor" fillOpacity="0.75">{hours}</text>
              </g>
            ))}

            {weekHours(step.hours, step.weeks).map((hours, i) => (
              <rect
                key={i}
                data-week={i + 1}
                x={x(i) + week * 0.15}
                y={top}
                width={week * 0.7}
                height={bottom - top}
                fill="currentColor"
                className="motion-safe:transition-transform motion-safe:duration-300"
                style={{ transform: `scaleY(${hours / max})`, transformOrigin: `0 ${bottom}px` }}
              />
            ))}

            {step.weeks > 0 && (
              <g>
                <rect x={x(26)} y={bottom + 2} width={week * step.weeks} height={4 * rem} fill="currentColor" />
                <text x={x(26 + step.weeks / 2)} y={h - 6 * rem} textAnchor="middle" fill="currentColor" className="font-bold">ledig</text>
              </g>
            )}
            <text x={left} y={h - 6 * rem} fill="currentColor" fillOpacity="0.75">{roomy && 'vecka '}1</text>
            <text x={right} y={h - 6 * rem} textAnchor="end" fill="currentColor" fillOpacity="0.75">{roomy && 'vecka '}52</text>

            {own && (
              <g fill="none" className={OWN}>
                {/* Ljus kant, så att linjen syns ovanpå staplarna. */}
                <path d={ownLine} strokeWidth="5" className="stroke-white forced-colors:stroke-[Canvas]" />
                <path d={ownLine} stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 3" />
              </g>
            )}
          </svg>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          {stepButton('Förra', index - 1)}
          <label htmlFor="arbetsar" className="sr-only">Välj år</label>
          <input
            id="arbetsar"
            type="range"
            min="0"
            max={STEPS.length - 1}
            step="1"
            value={index}
            aria-valuetext={describe(step)}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="h-11 min-w-24 flex-1 accent-accent"
          />
          {stepButton('Nästa', index + 1)}
        </div>

        <div className="mt-1 flex min-h-[5.5rem] flex-wrap content-start items-center gap-x-2 sm:min-h-[44px]">
          <p className="flex min-h-[44px] items-center">{step.text}</p>
          {step.event && eventButton(step.event)}
        </div>

        <div className="mt-2 border-t border-ink/15 pt-4">
          <h3 className="text-lg font-bold">Ditt eget år</h3>
          <p className="mt-1 text-sm">Fyll i ditt eget år, eller det ni vill ha.</p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <Field id="egna-timmar" label="Timmar i veckan" value={hoursText} onChange={setHours} valid={parseHours(hoursText) !== null} inputMode="decimal" error="Skriv timmar mellan 1 och 80." />
            <Field id="egna-dagar" label="Semesterdagar" value={daysText} onChange={setDays} valid={parseDays(daysText) !== null} inputMode="numeric" error="Skriv hela dagar mellan 0 och 60." />
          </div>
          <p role="status" className="min-h-[4.5rem] text-base sm:min-h-12">{own && compare(own, step)}</p>
        </div>
      </div>

      <div className="mt-4 text-sm text-ink/70">
        <p>
          Källor:{' '}
          {SOURCES.map(({ label, url }, i) => (
            <span key={url}>
              {i > 0 && ' och '}
              <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>{label}</a>
            </span>
          ))}
        </p>
        <details>
          <summary className={DETAILS}>Om siffrorna</summary>
          <div className="max-w-prose space-y-3 leading-relaxed">
            <p>
              Timmarna är den vanliga heltidsveckan enligt lag, och för 1915 det som var vanligt. Det är inte uppmätt arbetstid:
              övertid, helgdagar, sjukdom, deltid och bättre kollektivavtal är inte med.
            </p>
            <p>
              Lagarna gällde inte alla från början. Den från 1920 var främst till för industriarbetare. Statligt anställda,
              arbetsledare och tjänstemän i industrin stod utanför.
            </p>
            <p>
              Semesterstegen står på det år utredningen anger för lagen. Fyra dagars semester från 1931 är inte ritad.
              På 1990-talet var semestern en tid 27 dagar innan den blev 25 igen:
            </p>
            <p className="flex flex-wrap gap-x-4">{eventButton('1991-27dagar')}{eventButton('1994-2dagar')}</p>
            <p>
              Att semestern ligger från vecka 27 är bara ett sätt att rita. I ditt eget år räknas fem semesterdagar som en vecka.
            </p>
          </div>
          <table className="mt-4 w-full max-w-prose tabular-nums text-ink">
            <caption className="pb-1 text-left font-semibold">Alla nio stegen</caption>
            <thead>
              <tr className="border-b border-ink/30 align-bottom">
                <th scope="col" className="py-1 pr-2 text-left">År</th>
                <th scope="col" className="py-1 pr-2 text-right">Timmar i veckan</th>
                <th scope="col" className="py-1 pr-2 text-right">Veckors semester</th>
                <th scope="col" className="py-1 text-right">Timmar på ett år</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map((s) => (
                <tr key={s.year} className="border-b border-ink/10">
                  <th scope="row" className="py-1 pr-2 text-left font-normal">{stepYear(s)}</th>
                  <td className="py-1 pr-2 text-right">{s.approx && 'omkring '}{comma(s.hours)}</td>
                  <td className="py-1 pr-2 text-right">{s.weeks}</td>
                  <td className="py-1 text-right">{s.approx && 'omkring '}{stepTotal(s)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>

      {reading && <Modal event={reading} onClose={back} />}
    </section>
  )
}
