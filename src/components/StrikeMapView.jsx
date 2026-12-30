import { useEffect, useRef, useState } from 'react'
import events from '../data/events.json'
import data from '../data/strikes.json'
import {
  CRITIQUE, FIRST, LAST, SOURCES, eventsAt, nationalUpTo, nearest, placeAt, readPlaces, searchPlaces, stoppages, summary, totalUpTo,
} from '../strikes'
import { thousands } from '../worktime'
import { back } from '../keep'
import { useReading } from '../reading'
import { useChartSize } from '../chartSize'
import Modal from './Modal'

const LINK = 'text-accent underline underline-offset-2 hover:no-underline'
const DETAILS = 'min-h-[44px] cursor-pointer py-3 text-sm text-accent underline underline-offset-2 hover:no-underline'
const PILL = 'min-h-[44px] rounded-full border border-accent px-4 text-sm text-accent hover:bg-accent hover:text-white aria-disabled:cursor-default aria-disabled:border-ink/20 aria-disabled:bg-transparent aria-disabled:text-ink/60 forced-colors:aria-disabled:text-[GrayText]'
// Som i Curve: allt ritas med currentColor, som följer tvingade färger.
const DOT = 'text-accent forced-colors:text-[LinkText]'

const PLACES = readPlaces(data)
const [WIDTH, HEIGHT] = data.size
const UNPLACED = totalUpTo(data.unplaced, LAST)
// Det första året med en känd arbetsnedläggelse. Källan börjar 1859, men de åren är tomma.
const START = Math.min(...PLACES.map((p) => p.years[0][0]))
const NEAR = 2500 // kartans enhet är 100 meter: 250 km syns runt en vald ort

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Namn på de största orterna, så långt de får plats utan att krocka med varandra eller med
// en annan namngiven prick. Den valda går först. I väster hamnar namnet i havet till vänster.
function labels(dots, chosen, w, h, rem, west, apart) {
  const out = []
  for (const dot of [...(chosen ? [chosen] : []), ...dots]) {
    if (out.length > 7) break
    if (dot.place === chosen?.place && out.length) continue
    const text = dot === chosen ? `${dot.place.name}: ${thousands(dot.n)}` : dot.place.name
    const wide = (text.length * (dot === chosen ? 8 : 6.6) + 4) * rem
    const fits = { right: dot.x + dot.r + 4 + wide < w, left: dot.x - dot.r - 4 - wide > 0 }
    const right = dot.x < west ? !fits.left : fits.right
    if (!fits[right ? 'right' : 'left']) continue
    const from = right ? dot.x - dot.r : dot.x - dot.r - 4 - wide
    const box = { left: from, right: from + 2 * dot.r + 4 + wide, top: dot.y - 9 * rem - apart, bottom: dot.y + 9 * rem + apart }
    if (box.top < -apart || box.bottom > h + apart) continue
    if (out.some((o) => box.left < o.box.right && o.box.left < box.right && box.top < o.box.bottom && o.box.top < box.bottom)) continue
    out.push({ dot, text, right, box })
  }
  return out
}

// Mittpunkten för en ort nära kusten, flyttad så att inte halva kartan blir hav.
const inside = (at, view, size) => (view > size ? size / 2 : Math.min(Math.max(at, view / 2 - 150), size - view / 2 + 150))

function SwedenMap({ year, place, zoomed, onPick }) {
  const chart = useRef(null)
  const { w, h, rem } = useChartSize(chart, (width) => (innerWidth < 640 ? Math.min(430, Math.max(330, innerHeight - 470)) : Math.min(700, Math.max(440, innerHeight - 350), width * 1.8)))
  const near = zoomed && place
  const scale = near ? Math.min(w, h) / NEAR : Math.min((w - 12) / WIDTH, (h - 20) / HEIGHT)
  const [cx, cy] = near ? [inside(place.x, w / scale, WIDTH), inside(place.y, h / scale, HEIGHT)] : [WIDTH / 2, HEIGHT / 2]
  const dx = w / 2 - cx * scale
  const dy = h / 2 - cy * scale
  // Ytan följer antalet. Utan ett minsta mått syns inte orterna med en enda.
  const size = near ? 1 : 0.5 * (h / 400)
  const radius = (n) => Math.max(near ? 3.5 : 1.4, size * Math.sqrt(n))

  // Lika stora prickar ritas som ett enda streck med runda ändar: 80 element i stället för 1 400.
  const groups = new Map()
  const dots = []
  for (const p of PLACES) {
    const x = p.x * scale + dx
    const y = p.y * scale + dy
    if (x < -40 || y < -40 || x > w + 40 || y > h + 40) continue
    const n = totalUpTo(p.series, year)
    if (!n) continue
    groups.set(n, `${groups.get(n) ?? ''}M${x.toFixed(1)} ${y.toFixed(1)}h0`)
    dots.push({ place: p, x, y, r: radius(n), n })
  }
  dots.sort((a, b) => b.n - a.n)
  const chosen = place && (dots.find((d) => d.place === place) ?? { place, x: place.x * scale + dx, y: place.y * scale + dy, r: radius(1), n: 0 })
  const largest = dots.slice(0, 3).map((d) => `${d.place.name} (${thousands(d.n)})`).join(', ')

  return (
    <div ref={chart}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        height={h}
        role="img"
        aria-label={`${near ? `Karta över trakten kring ${place.name}` : 'Karta över Sverige'} med en prick per ort, till och med ${year}. Störst på kartan: ${largest || 'ingen ort ännu'}.`}
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          const point = { x: (e.clientX - box.left - dx) / scale, y: (e.clientY - box.top - dy) / scale }
          const hit = placeAt(PLACES, point, year, 24 / scale)
          if (hit) onPick(hit)
        }}
        className="block w-full cursor-pointer text-xs"
      >
        <path
          d={data.outline}
          transform={`translate(${dx} ${dy}) scale(${scale})`}
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeOpacity="0.45"
          className="fill-cream forced-colors:fill-[Canvas]"
        />
        <g fill="none" stroke="currentColor" strokeLinecap="round" className={DOT}>
          {[...groups].sort((a, b) => b[0] - a[0]).map(([n, d]) => (
            <path key={n} d={d} strokeWidth={2 * radius(n)} strokeOpacity="0.6" />
          ))}
        </g>
        {chosen && <circle cx={chosen.x} cy={chosen.y} r={chosen.r + 2} fill="none" stroke="currentColor" strokeWidth="2.5" />}
        <g fill="currentColor" strokeWidth="4" strokeLinejoin="round" className="stroke-white [paint-order:stroke] forced-colors:stroke-[Canvas]">
          {labels(dots, chosen, w, h, rem, near ? 0 : w / 2 - 0.08 * WIDTH * scale, near ? 0 : 6 * rem).map(({ dot, text, right }) => (
            <text key={dot.place.id} x={right ? dot.x + dot.r + 4 : dot.x - dot.r - 4} y={dot.y} dy="0.35em" textAnchor={right ? 'start' : 'end'} className={dot === chosen ? 'text-sm font-bold' : undefined}>
              {text}
            </text>
          ))}
        </g>
      </svg>
    </div>
  )
}

function YearBars({ place, year }) {
  const chart = useRef(null)
  const { w, h, rem } = useChartSize(chart, () => 150)
  const top = 18 * rem
  const bottom = h - 20 * rem
  const step = w / (LAST - FIRST + 1)
  const max = Math.max(...place.years.map(([, n]) => n))
  const x = (y) => (y - FIRST) * step
  return (
    <div ref={chart} className="mt-3">
      <svg viewBox={`0 0 ${w} ${h}`} height={h} role="img" aria-label={`Stapeldiagram, arbetsnedläggelser per år i ${place.name} ${FIRST} till ${LAST}. Siffrorna står under År för år.`} className="block w-full text-xs">
        <line x1="0" x2={w} y1={top} y2={top} stroke="currentColor" strokeOpacity="0.14" />
        <text x="0" y={top - 5 * rem} fill="currentColor" fillOpacity="0.75">{max} på ett år</text>
        {place.years.map(([y, n]) => (
          <rect key={y} x={x(y)} y={bottom - (n / max) * (bottom - top)} width={Math.max(2, step * 0.8)} height={(n / max) * (bottom - top)} fill="currentColor" fillOpacity={y <= year ? 1 : 0.3} className={DOT} />
        ))}
        <line x1="0" x2={w} y1={bottom} y2={bottom} stroke="currentColor" strokeOpacity="0.6" />
        {[1860, 1880, 1900, 1920].map((y) => (
          <text key={y} x={x(y)} y={h - 5 * rem} fill="currentColor" fillOpacity="0.75">{y}</text>
        ))}
        <text x={w} y={h - 5 * rem} textAnchor="end" fill="currentColor" fillOpacity="0.75">{LAST}</text>
      </svg>
    </div>
  )
}

export default function StrikeMapView() {
  // Orten och året sparas med flit inte (keep.js): var man bor eller kommer ifrån är
  // besökarens ensak, och integritet.html räknar upp det som ligger kvar i fliken.
  const [text, setText] = useState('')
  const [searching, setSearching] = useState(false)
  const [place, setPlace] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const [year, setYear] = useState(LAST)
  const [playing, setPlaying] = useState(false)
  const [reading, read] = useReading()
  const answer = useRef(null)
  const title = useRef(null)

  const hits = searching ? searchPlaces(PLACES, text) : []
  const nothing = searching && text.trim() !== '' && hits.length === 0

  // Utan rörelse: ett steg per årtionde i stället för 75 år på 12 sekunder.
  useEffect(() => {
    if (!playing) return
    const calm = still()
    const timer = setInterval(() => setYear((y) => Math.min(LAST, calm ? Math.floor(y / 10) * 10 + 10 : y + 1)), calm ? 1500 : 160)
    return () => clearInterval(timer)
  }, [playing])
  useEffect(() => { if (year === LAST) setPlaying(false) }, [year])

  // På telefon ligger svaret under kartan: rulla till diagrammets slut, då syns både det och kartan.
  useEffect(() => {
    if (place) answer.current.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' })
  }, [place])

  const pick = (next) => {
    setPlace(next)
    setZoomed(true)
    setSearching(false)
    setText(next.name)
  }
  const pickHit = (next) => {
    pick(next)
    // Knappen man tryckte på försvinner med listan, och fokus med den.
    title.current.focus({ preventScroll: true })
  }

  return (
    <section aria-labelledby="strejkkartan" className="[overflow-wrap:anywhere]">
      <h2 id="strejkkartan" className="text-center text-xl font-bold text-accent sm:text-2xl">Strejkkartan</h2>
      <p className="mx-auto mt-1 mb-4 max-w-md text-center text-sm text-ink/70 sm:max-w-none">
        Kända strejker och lockouter i Sverige {FIRST} till {LAST}. Sök din ort eller tryck på kartan.
      </p>

      <div className="grid gap-x-8 rounded-2xl bg-white p-3 text-ink shadow-lg ring-1 ring-black/5 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr] sm:px-6 sm:py-5 forced-colors:border">
        <div className="sm:col-start-2">
          <label htmlFor="ort" className="block text-sm font-semibold">Sök din ort</label>
          <input
            id="ort"
            type="search"
            autoComplete="off"
            maxLength={60}
            value={text}
            enterKeyHint="search"
            onChange={(e) => {
              setText(e.target.value)
              setSearching(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && hits[0]) pickHit(hits[0])
              if (e.key === 'Escape') setSearching(false)
            }}
            aria-describedby="ort-svar"
            className="mt-1 min-h-[44px] w-full rounded-lg border border-ink/40 bg-white px-3 py-2 focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent"
          />
          <p id="ort-svar" role="status" className={nothing ? 'mt-2 text-sm' : 'sr-only'}>
            {nothing && 'Ingen känd arbetsnedläggelse på en ort med det namnet. Det kan ha strejkats ändå: listan är inte fullständig, och orten kan stå under socknens namn. Prova en ort i närheten eller tryck på kartan.'}
            {hits.length > 0 && `${hits.length} förslag`}
          </p>
          {hits.length > 0 && (
            <ul aria-label="Förslag" className="mt-1 divide-y divide-ink/10 rounded-lg border border-ink/20">
              {hits.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => pickHit(p)} className="flex min-h-[44px] w-full flex-wrap items-center gap-x-2 px-3 py-2 text-left hover:bg-cream">
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-sm text-ink/70">{p.county}{p.also && `, även ${p.also}`}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-2 sm:col-start-1 sm:row-span-3 sm:row-start-1 sm:mt-0">
          <SwedenMap year={year} place={place} zoomed={zoomed} onPick={pick} />
          <p className="text-center text-xs text-ink/70">Större prick betyder fler arbetsnedläggelser.</p>
        </div>

        <div className="mt-2 sm:col-start-2 sm:mt-5">
          <p className="flex flex-wrap items-end justify-between gap-x-4 tabular-nums">
            <span><span className="block text-sm">Till och med</span>{' '}<span className="block text-2xl leading-8 font-bold sm:text-3xl sm:leading-10">{year}</span></span>{' '}
            <span className="text-right"><span className="block text-sm">kända arbetsnedläggelser i landet</span>{' '}<span className="block text-2xl leading-8 font-bold sm:text-3xl sm:leading-10">{thousands(nationalUpTo(data, year))}</span></span>
          </p>
          <label htmlFor="kartar" className="sr-only">Till och med år</label>
          <input
            id="kartar"
            type="range"
            min={START}
            max={LAST}
            value={year}
            aria-valuetext={`Till och med ${year}: ${stoppages(nationalUpTo(data, year))}`}
            onChange={(e) => {
              setPlaying(false)
              setYear(Number(e.target.value))
            }}
            className="h-11 w-full accent-accent"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                if (!playing && year === LAST) setYear(START)
                setPlaying(!playing)
              }}
              className={PILL}
            >
              {playing ? 'Pausa' : 'Spela upp'}
            </button>
            {/* aria-disabled och inte disabled: en avstängd knapp tappar tangentbordets fokus. */}
            <button type="button" aria-disabled={!zoomed} onClick={() => setZoomed(false)} className={PILL}>Visa hela Sverige</button>
          </div>
        </div>

        <div className="mt-4 border-t border-ink/15 pt-4 sm:col-start-2">
          <div role="status">
            <h3 ref={title} tabIndex={-1} className="text-lg font-bold outline-hidden">{place ? `${place.name}, ${place.county}` : 'Välj en ort för att se dess år.'}</h3>
            {place && <p className="mt-1">{summary(place)}</p>}
          </div>
          {place && (
            <>
              {place.also && <p className="mt-1 text-sm text-ink/70">I källan även {place.also}.</p>}
              <YearBars place={place} year={year} />
              <div ref={answer} />
              <details>
                <summary className={DETAILS}>År för år</summary>
                <p className="text-sm leading-relaxed">{place.years.map(([y, n]) => `${y}: ${n}`).join(', ')}.</p>
              </details>
              {eventsAt(place).map((id) => {
                const event = events.find((e) => e.id === id)
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={(e) => {
                      // Safari ger inte en tryckt knapp fokus, och då kom det inte tillbaka hit.
                      e.currentTarget.focus()
                      setPlaying(false)
                      read(event)
                    }}
                    className={`min-h-[44px] text-left ${LINK}`}
                  >
                    I tidslinjen: {event.title}
                  </button>
                )
              })}
              <h4 className="mt-2 text-sm font-semibold">Närmaste orter</h4>
              <ul className="mt-1 flex flex-wrap gap-2">
                {nearest(PLACES, place).map((p, i) => (
                  <li key={i}><button type="button" onClick={() => pick(p)} className={PILL}>{p.name}</button></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 text-sm text-ink/70">
        <p>
          Siffror: Enflo, Molinder och Karlsson, Lunds universitet (
          {SOURCES.map(({ label, url }, i) => (
            <span key={url}>{i > 0 && ' och '}<a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>{label}</a></span>
          ))}
          ). Kartkontur: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer" className={LINK}>Natural Earth</a>.
        </p>
        <details>
          <summary className={DETAILS}>Om siffrorna</summary>
          <div className="max-w-prose space-y-3 leading-relaxed">
            <p>En arbetsnedläggelse är en strejk eller en lockout. De allra flesta var strejker.</p>
            <p>
              Kartan visar de arbetsnedläggelser forskarna känner till, inte alla som har hänt. Fram till 1902 bygger de på tidningar,
              framför allt Axel Raphaels lista, och den är inte fullständig: för Norrköping 1870 till 1902 har den 47, medan en annan
              forskare hittade 92 i ortens tidningar (<a href={CRITIQUE.url} target="_blank" rel="noopener noreferrer" className={LINK}>{CRITIQUE.label}</a>).
              Åren 1903 till 1927 kommer ur den officiella statistiken och 1928 till 1938 ur arkiv. En del av ökningen kan alltså vara bättre räkning.
            </p>
            <p>
              Siffrorna räknar konflikter, inte människor eller dagar. En stor och en liten strejk väger lika: 1909, storstrejkens år,
              har färre än 1908.
            </p>
            <p>
              {thousands(UNPLACED)} av {thousands(data.total)} arbetsnedläggelser går inte att sätta ut på kartan, till exempel för att de gällde en hel
              järnväg. De räknas med i landets summa.
            </p>
            <p>
              Ortnamnen är källans: en stad, en kommun eller en socken, och de kan skilja sig från dagens. Olika stavningar av samma ort är
              sammanslagna. Orter i samma socken kan ha samma punkt, och någon prick kan ligga fel. Länen är dagens.
            </p>
            <p>Prickens yta följer antalet, men de minsta är ritade något större för att synas.</p>
          </div>
        </details>
      </div>

      {reading && <Modal event={reading} onClose={back} />}
    </section>
  )
}
