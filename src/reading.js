import { useEffect, useState } from 'react'
import events from './data/events.json'

const readingNow = () => events.find((e) => e.id === history.state?.reading) ?? null

// Händelsen som läses i rutan inne i en annan vy än tidslinjen, om någon. Rutan är ett
// steg i historiken, så att bakåtknappen stänger den och inte hela vyn.
export function useReading() {
  const [reading, setReading] = useState(readingNow)
  useEffect(() => {
    const sync = () => setReading(readingNow())
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])
  const read = (event) => {
    history.pushState({ ...history.state, reading: event.id }, '')
    setReading(event)
  }
  return [reading, read]
}
