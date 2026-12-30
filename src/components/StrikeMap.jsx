import { useEffect, useState } from 'react'

// Kartan med sina siffror är 35 KB och hämtas först när vyn öppnas, så att tidslinjen
// laddar lika fort som förut.
export default function StrikeMap() {
  const [View, setView] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let left = false
    import('./StrikeMapView').then(
      (module) => { if (!left) setView(() => module.default) },
      // Nätet är borta, eller så är fliken öppen sedan före en ny version, som tagit bort filen.
      () => { if (!left) setFailed(true) },
    )
    return () => { left = true }
  }, [])

  if (View) return <View />
  return (
    <div role="status" className="py-24 text-center text-ink">
      {failed ? 'Kartan kunde inte laddas. Ladda om sidan.' : 'Hämtar kartan …'}
      {failed && (
        <p className="mt-3">
          <button type="button" onClick={() => location.reload()} className="min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent hover:bg-accent hover:text-white">
            Ladda om sidan
          </button>
        </p>
      )}
    </div>
  )
}
