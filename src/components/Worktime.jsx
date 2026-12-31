import { useState } from 'react'
import events from '../data/events.json'
import {
  SOURCES, STEPS, comma, compare, describe, parseDays, parseHours, parseOwn, stepHoliday, stepTotal, stepYear, thousands, yearHours,
} from '../worktime'
import { back } from '../keep'
import { useReading } from '../reading'
import { CHIP, CHIP_OFF, CHIP_ON } from '../shared'
import Modal from './Modal'

const LINK = 'text-accent underline underline-offset-2 hover:no-underline'
const DETAILS = 'min-h-[44px] cursor-pointer py-3 text-sm text-accent underline underline-offset-2 hover:no-underline'

// Stapelns längd är årets timmar. Skalan är densamma för alla år, så att arbetarens stapel krymper när man byter år.
function Bar({ name, total, hours, max, color }) {
  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="font-semibold">{name}</span>
        <span><span className="text-xl font-bold tabular-nums">{total}</span> timmar</span>
      </p>
      <div
        data-bar={Math.round(hours)}
        className={`mt-1 h-10 rounded-md motion-safe:transition-[width] motion-safe:duration-300 sm:h-12 forced-colors:forced-color-adjust-none ${color}`}
        style={{ width: `${(hours / max) * 100}%` }}
      />
    </div>
  )
}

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

  const step = STEPS[index]
  const own = parseOwn(hoursText, daysText)
  const ownHours = own ? yearHours(own.hours, own.weeks) : 0
  const max = Math.max(ownHours, yearHours(STEPS[0].hours, STEPS[0].weeks))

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

  return (
    <section aria-labelledby="arbetsaret" className="mx-auto max-w-2xl [overflow-wrap:anywhere]">
      <h2 id="arbetsaret" className="text-center text-xl font-bold text-accent sm:text-2xl">Arbetsåret</h2>
      <p className="mt-1 mb-4 text-center text-sm text-ink/70">Hur många timmar jobbar du på ett år, och hur många var det förr?</p>

      <div className="rounded-2xl bg-white p-4 text-ink shadow-lg ring-1 ring-black/5 sm:p-6 forced-colors:border">
        <h3 className="text-lg font-bold">Ditt arbetsår</h3>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <Field id="egna-timmar" label="Timmar i veckan" value={hoursText} onChange={setHours} valid={parseHours(hoursText) !== null} inputMode="decimal" error="Skriv timmar mellan 1 och 80." />
          <Field id="egna-dagar" label="Semesterdagar" value={daysText} onChange={setDays} valid={parseDays(daysText) !== null} inputMode="numeric" error="Skriv hela dagar mellan 0 och 60." />
        </div>

        <h3 id="valj-ar" className="text-lg font-bold">Jämför med arbetaren</h3>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-labelledby="valj-ar">
          {STEPS.map((s, i) => (
            <button key={s.year} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`${CHIP} ${i === index ? CHIP_ON : CHIP_OFF}`}>
              {s.year}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <Bar name="Du" total={own ? thousands(ownHours) : '?'} hours={ownHours} max={max} color="bg-accent forced-colors:bg-[LinkText]" />
          <Bar name={`Arbetaren ${stepYear(step)}`} total={`${step.approx ? 'omkring ' : ''}${stepTotal(step)}`} hours={yearHours(step.hours, step.weeks)} max={max} color="bg-[#b9b0a2] forced-colors:bg-[CanvasText]" />
        </div>

        {/* Reserverade rader, så att sidan inte hoppar när man byter år. */}
        <p role="status" className="mt-4 min-h-[5.25rem] text-lg font-semibold sm:min-h-14">{own && compare(own, step)}</p>

        <div className="mt-3 min-h-[7rem] border-t border-ink/15 pt-3 text-sm sm:min-h-[5.5rem]">
          <p>{describe(step)} {step.text}</p>
          {step.event && eventButton(step.event)}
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
              Semesterstegen står på det år utredningen anger för lagen. Fyra dagars semester från 1931 är inte med.
              På 1990-talet var semestern en tid 27 dagar innan den blev 25 igen:
            </p>
            <p className="flex flex-wrap gap-x-4">{eventButton('1991-27dagar')}{eventButton('1994-2dagar')}</p>
            <p>I ditt eget år räknas fem semesterdagar som en vecka.</p>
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
