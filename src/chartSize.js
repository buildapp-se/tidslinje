import { useLayoutEffect, useState } from 'react'

// Ett diagrams mått i px, så att text och linjer har samma storlek på telefon
// och dator. rem följer webbläsarens textstorlek. `heightFor` får bredden.
export function useChartSize(chart, heightFor) {
  const [size, setSize] = useState({ w: 360, h: 300, rem: 1 })
  useLayoutEffect(() => {
    const measure = () => {
      const w = chart.current?.clientWidth
      if (!w) return // sidan håller på att lämnas: bredden är 0 och allt hade fått negativa mått
      setSize({ w, h: Math.round(heightFor(w)), rem: parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(chart.current)
    return () => observer.disconnect()
  }, [])
  return size
}
