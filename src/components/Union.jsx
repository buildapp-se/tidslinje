import { useRef } from 'react'
import unions from '../data/unions.json'
import { GROUPS, origin } from '../unions'

// Rullar till förbundets första märke och flyttar fokus dit, så att den som
// använder tangentbord eller skärmläsare fortsätter därifrån.
function showFirstMark() {
  const mark = document.querySelector('[data-union-mark]')
  mark.focus({ preventScroll: true })
  mark.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

// Skriv aldrig "ditt förbund": facktillhörighet är en känslig personuppgift, och
// valet är till för att slå upp något (se CONTEXT.md).
export default function Union({ union, onChange, events, marked, onOpen }) {
  const field = useRef(null)

  return (
    <div className="mb-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <label htmlFor="forbund" className="text-sm font-semibold text-ink sm:w-40">Välj ett förbund</label>
        <select
          ref={field}
          id="forbund"
          // off: annars fyller webbläsaren i valet igen efter en omladdning.
          autoComplete="off"
          value={union?.id ?? ''}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby="forbund-urval"
          className="min-h-[44px] max-w-full rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm text-ink focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent"
        >
          <option value="">Inget valt</option>
          {GROUPS.map((group) => (
            <optgroup key={group} label={group}>
              {unions.filter((u) => u.group === group).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </optgroup>
          ))}
        </select>
        <p id="forbund-urval" className="grow basis-60 text-sm text-ink/70">
          Se när det bildades och vad det växte fram ur. Listan är ett urval av förbund.
        </p>
      </div>

      <div className={union ? 'mt-3 rounded-lg bg-white p-4 [overflow-wrap:anywhere] sm:p-5 forced-colors:border' : undefined}>
        {union && <h2 className="text-xl font-bold text-accent">{union.name}</h2>}
        {/* Regionen finns alltid och bara texten byts, som träffräknaren i Timeline. */}
        <p role="status" className={union ? 'mt-1 text-sm text-ink/70' : undefined}>{union && origin(union)}</p>
        {union && (
          <>
            <ol className="mt-4">
              {union.steps.map((step, i) => (
                <li key={step.year} className="relative flex gap-3 pb-4 text-sm last:pb-0">
                  {/* Linjen går från punkt till punkt, så den slutar vid det sista steget. */}
                  {i < union.steps.length - 1 && <span className="absolute left-1.5 top-2.5 h-full w-px -translate-x-1/2 bg-ink/25" />}
                  <span className="relative mt-1 h-3 w-3 flex-none rounded-full border border-accent bg-accent" />
                  {/* flex-wrap och min-w: vid förstorad text hamnar meningen under årtalet i
                      stället för med tre bokstäver per rad. */}
                  <span className="flex min-w-0 max-w-prose flex-1 flex-wrap gap-x-3">
                    <span className="flex-none font-bold text-accent">{step.year}</span>
                    <span className="min-w-[min(8rem,100%)] flex-1 text-ink">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
              <button
                type="button"
                onClick={showFirstMark}
                disabled={!marked}
                className="min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent transition-colors enabled:hover:bg-accent enabled:hover:text-white disabled:border-ink/25 disabled:text-ink/50"
              >
                Visa i tidslinjen
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange('')
                  field.current.focus()
                }}
                className="min-h-[44px] text-sm text-accent underline hover:no-underline"
              >
                Ta bort valet
              </button>
            </div>

            {union.events.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-semibold text-ink">Händelser i tidslinjen</h3>
                <ul className="mt-1 divide-y divide-ink/10 border-y border-ink/10">
                  {union.events.map((id) => events.find((e) => e.id === id)).map((event) => (
                    <li key={event.id}>
                      <button
                        type="button"
                        onClick={(e) => {
                          // Safari ger inte en tryckt knapp fokus, se Born.jsx.
                          e.currentTarget.focus()
                          onOpen(event)
                        }}
                        className="flex min-h-[44px] w-full items-baseline gap-3 py-2.5 text-left text-sm text-ink hover:text-accent"
                      >
                        <span className="flex-none font-bold text-accent">{event.year}</span>
                        <span className="min-w-0 underline decoration-ink/30 underline-offset-4">{event.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="mt-5 text-sm font-semibold text-ink">Källor</h3>
            <ul className="flex flex-wrap gap-x-5">
              {union.sources.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm text-ink/70 underline underline-offset-2 hover:text-accent">{label}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
