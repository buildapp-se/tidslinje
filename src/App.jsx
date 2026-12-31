import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { kept, keep, keepPlace, restorePlace, pushView, back } from './keep'
import Timeline from './components/Timeline'
import Game from './components/Game'
import Curve from './components/Curve'
import Worktime from './components/Worktime'
import StrikeMap from './components/StrikeMap'
import Logo from './components/Logo'

// Vyerna utöver tidslinjen. Id är nyckeln i history.state.
const VIEWS = [
  { id: 'game', View: Game, label: () => (kept.round?.game.results.length ? 'Tillbaka till spelet' : 'Spela: lägg korten i ordning') },
  { id: 'curve', View: Curve, label: () => 'Rita medlemskurvan' },
  { id: 'worktime', View: Worktime, label: () => 'Jämför arbetsåret' },
  { id: 'map', View: StrikeMap, label: () => 'Se strejkkartan' },
]
// En huvudknapp, spelet. De andra är länkar, så att första skärmen har ett tydligt val.
const MAIN = 'rounded-lg bg-accent px-5 font-semibold text-white hover:bg-accent/90 active:scale-[0.97] forced-colors:border'
const OTHER = 'text-left text-accent underline underline-offset-4 hover:no-underline'
const BACK = 'rounded-lg border border-accent px-4 text-accent hover:bg-accent hover:text-white'
const viewNow = () => VIEWS.find((v) => history.state?.[v.id])

export default function App() {
  // Vyerna är egna steg i historiken men syns inte i adressen:
  // bakåtknappen stänger dem, och en delad länk visar tidslinjen.
  const [view, setView] = useState(viewNow)
  const buttons = useRef({})
  const lastView = useRef(view)

  useLayoutEffect(keepPlace, [])
  useLayoutEffect(restorePlace, [view])

  useEffect(() => {
    const sync = () => {
      keep({})
      setView(viewNow())
    }
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])

  // Stängdes vyn med webbläsarens bakåtknapp försvann det som hade fokus.
  useEffect(() => {
    if (lastView.current && !view && document.activeElement === document.body) buttons.current[lastView.current.id].focus({ preventScroll: true })
    lastView.current = view
  }, [view])

  const open = (next) => {
    pushView(next.id)
    setView(next)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* I de andra vyerna är huvudet en rad, så att innehållet syns direkt på en mobilskärm. */}
      <header className={`mx-auto max-w-4xl px-4 pt-6 sm:pt-10 ${view ? 'flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-2' : ''}`}>
        {/* Loggan är sidans namn och därför dess h1: utan den saknade sidan
            huvudrubrik, och epokernas h2 hängde i luften för skärmläsare. */}
        <h1 className="m-0">
          <Logo className="h-7 sm:h-9 w-auto max-w-full" />
        </h1>
        {!view && <p className="mt-2 text-ink/70">Klass, kamp och kompromiss: från 1846 till i dag</p>}
        {/* Knappen som öppnade vyn är samma element som stänger den, så fokus står kvar. */}
        <div className={`flex flex-wrap items-center gap-x-6 ${view ? '' : 'mt-4'}`}>
          {VIEWS.filter((v) => !view || v === view).map((v) => (
            <button
              key={v.id}
              ref={(el) => { buttons.current[v.id] = el }}
              type="button"
              // detail: andra klicket i ett dubbelklick skulle öppna vyn igen.
              onClick={(e) => { if (e.detail < 2) (view ? back() : open(v)) }}
              className={`min-h-[44px] transition-[color,background-color,scale] duration-150 ${view ? BACK : v.id === 'game' ? MAIN : OTHER}`}
            >
              {view ? 'Tillbaka till tidslinjen' : v.label()}
            </button>
          ))}
        </div>
      </header>
      <main className={`max-w-4xl mx-auto px-4 ${view ? 'py-4 sm:py-8' : 'pt-6 pb-12 sm:pt-8'}`}>
        {view ? <view.View /> : <Timeline />}
      </main>
      <footer className="max-w-4xl mx-auto px-4 pb-10 text-sm text-ink/70">
        <a className="inline-flex min-h-[44px] items-center hover:text-accent underline underline-offset-2" href="integritet.html">
          Integritetspolicy
        </a>
      </footer>
    </div>
  )
}
