import { useEffect, useRef, useState } from 'react'
import { kept, keep, back } from './keep'
import Timeline from './components/Timeline'
import Game from './components/Game'
import Logo from './components/Logo'

export default function App() {
  // Spelet är ett eget steg i historiken men syns inte i adressen: bakåtknappen
  // stänger spelet, och en delad länk visar tidslinjen.
  const [playing, setPlaying] = useState(() => Boolean(history.state?.game))
  const toggle = useRef(null)
  const wasPlaying = useRef(playing)

  useEffect(() => {
    const sync = () => {
      keep({})
      setPlaying(Boolean(history.state?.game))
    }
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])

  // Stängdes spelet med webbläsarens bakåtknapp försvann det som hade fokus.
  useEffect(() => {
    if (wasPlaying.current && !playing && document.activeElement === document.body) toggle.current.focus({ preventScroll: true })
    wasPlaying.current = playing
  }, [playing])

  const open = () => {
    history.pushState({ ...history.state, game: true }, '')
    setPlaying(true)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* I spelet krymper luften runt rubriken, så att kortet och tidslinjen
          syns direkt på en mobilskärm. */}
      <header className={`px-4 text-center ${playing ? 'pt-6 pb-2 sm:py-10' : 'py-10'}`}>
        {/* Loggan är sidans namn och därför dess h1: utan den saknade sidan
            huvudrubrik, och epokernas h2 hängde i luften för skärmläsare. */}
        <h1 className="m-0">
          <Logo className="h-7 sm:h-9 w-auto max-w-full mx-auto" />
        </h1>
        <p className="mt-3 text-ink/70 text-sm">Klass, kamp och kompromiss: från 1846 till i dag</p>
        <button
          ref={toggle}
          type="button"
          // detail: andra klicket i ett dubbelklick skulle öppna spelet igen.
          onClick={(e) => { if (e.detail < 2) (playing ? back : open)() }}
          className="mt-4 min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent hover:bg-accent hover:text-white transition-colors"
        >
          {playing ? 'Tillbaka till tidslinjen' : kept.round?.game.results.length ? 'Tillbaka till spelet' : 'Spela: lägg korten i ordning'}
        </button>
      </header>
      <main className={`max-w-4xl mx-auto px-4 ${playing ? 'py-4 sm:py-8' : 'py-12'}`}>
        {playing ? <Game /> : <Timeline />}
      </main>
      <footer className="max-w-4xl mx-auto px-4 pb-10 text-sm text-ink/70">
        <a className="inline-flex min-h-[44px] items-center hover:text-accent underline underline-offset-2" href="integritet.html">
          Integritetspolicy
        </a>
      </footer>
    </div>
  )
}
