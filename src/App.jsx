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
  { id: 'curve', View: Curve, label: () => 'Rita: hur många var med i facket?' },
  { id: 'worktime', View: Worktime, label: () => 'Jämför: ditt arbetsår och 1915 års' },
  { id: 'map', View: StrikeMap, label: () => 'Karta: strejkade de på din ort?' },
]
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
      {/* I de andra vyerna krymper luften runt rubriken, så att innehållet
          syns direkt på en mobilskärm. */}
      <header className={`px-4 text-center ${view ? 'pt-6 pb-2 sm:py-10' : 'pt-10 pb-6 sm:pb-10'}`}>
        {/* Loggan är sidans namn och därför dess h1: utan den saknade sidan
            huvudrubrik, och epokernas h2 hängde i luften för skärmläsare. */}
        <h1 className="m-0">
          <Logo className="h-7 sm:h-9 w-auto max-w-full mx-auto" />
        </h1>
        <p className="mt-3 text-ink/70 text-sm">Klass, kamp och kompromiss: från 1846 till i dag</p>
        {/* Knappen som öppnade vyn är samma element som stänger den, så fokus står kvar. */}
        {/* Två kolumner på telefon, så att fyra knappar inte tar mer höjd än tre gjorde. Med förstorad text blir det en. */}
        <div className={`mt-4 gap-2 sm:flex sm:flex-wrap sm:justify-center ${view ? 'flex justify-center' : 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))]'}`}>
          {VIEWS.filter((v) => !view || v === view).map((v) => (
            <button
              key={v.id}
              ref={(el) => { buttons.current[v.id] = el }}
              type="button"
              // detail: andra klicket i ett dubbelklick skulle öppna vyn igen.
              onClick={(e) => { if (e.detail < 2) (view ? back() : open(v)) }}
              className="min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent hover:bg-accent hover:text-white transition-colors"
            >
              {view ? 'Tillbaka till tidslinjen' : v.label()}
            </button>
          ))}
        </div>
      </header>
      <main className={`max-w-4xl mx-auto px-4 ${view ? 'py-4 sm:py-8' : 'pt-8 pb-12 sm:pt-12'}`}>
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
