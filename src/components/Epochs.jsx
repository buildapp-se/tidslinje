import { useEffect, useState } from 'react'

// Rullar direkt, inte mjukt: det är upp till 20 000 px. Fokus följer med till rubriken.
function show(id) {
  const section = document.getElementById(id)
  section.scrollIntoView({ block: 'start' })
  section.querySelector('h2').focus({ preventScroll: true })
}

// Genvägar till epokerna, överst på skärmen hela vägen ner. Knappar och inte
// #-länkar: adressens # är händelsens direktlänk (src/link.js).
export default function Epochs({ epochs }) {
  const [current, setCurrent] = useState(null)
  const ids = epochs.map((e) => e.id).join()

  // Epoken som passerar en linje en tredjedel ner på skärmen.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        setCurrent((now) => (isIntersecting ? target.id : now === target.id ? null : now))
      }
    }, { rootMargin: '-33% 0px -66% 0px' })
    for (const id of ids.split(',').filter(Boolean)) observer.observe(document.getElementById(id))
    return () => observer.disconnect()
  }, [ids])

  if (epochs.length < 2) return null
  return (
    // Klistrad bara när skärmen rymmer den, som spelets panel.
    <nav aria-label="Epoker" className="top-0 z-20 -mx-4 border-b border-ink/20 bg-cream px-4 md:mx-0 md:px-0 [@media(min-height:36em)]:sticky">
      <div className="flex flex-wrap gap-x-4 sm:gap-x-8">
        {epochs.map(({ id, title, years }) => (
          <button
            key={id}
            type="button"
            aria-current={current === id || undefined}
            onClick={() => show(id)}
            className={`-mb-px min-h-[44px] border-b-4 text-left text-sm font-semibold transition-colors sm:text-base ${current === id
              ? 'border-accent text-accent forced-colors:border-[Highlight]'
              : 'border-transparent text-ink underline decoration-ink/35 underline-offset-4 hover:text-accent forced-colors:border-[Canvas]'}`}
          >
            {years}
            <span className="sr-only md:not-sr-only">{` ${title}`}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
