import { useRef, useState } from 'react'
import { FIRST_BORN, MILESTONES, lastBorn, parseBorn, relation } from '../born'
import { todayFor } from '../today'

export default function Born({ value, onChange, events, onOpen }) {
  const field = useRef(null)
  const born = parseBorn(value, events)
  // Ett halvskrivet år är inget fel förrän besökaren lämnar fältet (eller trycker Enter).
  const [left, setLeft] = useState(true)
  const invalid = born === null && value.trim() !== '' && (left || value.trim().length === 4)

  return (
    <div className="mb-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <label htmlFor="fodelsear" className="text-sm font-semibold text-ink sm:w-40">Vilket år är du född?</label>
        <input
          ref={field}
          id="fodelsear"
          type="text"
          inputMode="numeric"
          maxLength={4}
          autoComplete="off"
          value={value}
          onChange={(e) => {
            setLeft(false)
            onChange(e.target.value)
          }}
          onBlur={() => setLeft(true)}
          enterKeyHint="done"
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
          placeholder="t.ex. 1975"
          aria-invalid={invalid}
          aria-describedby="fodelsear-svar"
          className="w-[7.5rem] min-h-[44px] rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm text-ink placeholder:text-ink/70 focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className={born === null ? undefined : 'mt-3 rounded-lg bg-white p-4 [overflow-wrap:anywhere] sm:p-5 forced-colors:border'}>
        {born !== null && <h2 className="text-xl font-bold text-accent">Född {born}</h2>}
        {/* Regionen finns alltid och bara texten byts, som träffräknaren i Timeline. */}
        <p id="fodelsear-svar" role="status" className={born !== null ? 'mt-1 text-sm text-ink/70' : invalid ? 'mt-1 text-sm text-accent' : undefined}>
          {invalid && `Skriv ett år mellan ${FIRST_BORN} och ${lastBorn(events)}.`}
          {born !== null && `${events.filter((e) => e.year > born).length} av tidslinjens ${events.length} händelser har skett efter ditt födelseår.`}
        </p>
        {born !== null && (
          <>
            <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
              {MILESTONES.map((id) => events.find((e) => e.id === id)).map((event) => {
                const today = todayFor(event.id)
                return (
                <li key={event.id}>
                  <button
                    type="button"
                    onClick={(e) => {
                      // Safari ger inte en tryckt knapp fokus, och då hade sidan
                      // hoppat till händelsens kort när rutan stängs.
                      e.currentTarget.focus()
                      onOpen(event)
                    }}
                    className="flex min-h-[44px] w-full items-baseline gap-3 py-2.5 text-left text-sm text-ink hover:text-accent"
                  >
                    <span className="flex-none font-bold text-accent">{event.year}</span>
                    <span className="block min-w-0 flex-1">
                      <span className="flex flex-col sm:flex-row sm:justify-between sm:gap-x-4">
                        <span className="underline decoration-ink/30 underline-offset-4">{event.title}</span>
                        <span className={event.year < born ? 'text-ink/70' : 'font-semibold text-accent'}>{relation(event.year, born)}</span>
                      </span>
                      {today && (
                        <span className="mt-1 block text-ink">
                          <span className="font-bold text-accent">I dag:</span> {today.short}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                onChange('')
                field.current.focus()
              }}
              className="-mb-2 mt-1 min-h-[44px] text-sm text-accent underline hover:no-underline"
            >
              Ta bort födelseåret
            </button>
          </>
        )}
      </div>
    </div>
  )
}
