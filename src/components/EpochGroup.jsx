import { Fragment } from 'react'
import EventCard from './EventCard'
import { isLandmark } from '../shared'

// Årtal mellan korten: "här föds du" fyllt, förbundets steg med bara kontur.
// Flera i rad hålls ihop. tabIndex: "Visa i tidslinjen" flyttar fokus till det första.
function Marks({ marks }) {
  return marks.map((mark, i) => (
    <div key={mark.text} className={`relative z-10 flex items-center md:justify-center ${i < marks.length - 1 ? 'mb-3' : 'mb-5 md:mb-8'}`}>
      <span className="flex w-6 flex-none justify-center md:hidden">
        <span className={`h-4 w-4 rounded-full border-2 ${mark.union ? 'border-accent bg-white' : 'border-white bg-accent'}`} />
      </span>
      {/* Kanten syns i tvingade färger, där bakgrunden försvinner. */}
      <p
        {...(mark.union && { tabIndex: -1, 'data-union-mark': true })}
        className={`ml-3 border border-accent px-4 py-1.5 font-semibold [overflow-wrap:anywhere] md:ml-0 ${mark.union
          ? 'rounded-lg bg-white text-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent'
          : 'rounded-lg bg-accent text-white'}`}
      >
        {mark.text}
      </p>
    </div>
  ))
}

export default function EpochGroup({ epoch, events, query, born, marks = [], onOpen }) {
  if (events.length === 0) return null
  let narrow = 0 // korten med stor bild går över hela bredden och räknas inte i vänster/höger

  return (
    <section id={epoch.id} className="pt-8 pb-10">
      {/* Mitt på linjen: till vänster på mobil, centrerad på desktop. Epokraden
          (Epochs.jsx) flyttar fokus till rubriken. */}
      <div className="mb-8 md:mb-12 md:text-center">
        <h2 tabIndex={-1} className="text-2xl font-extrabold leading-tight text-ink focus:outline-hidden [overflow-wrap:anywhere] sm:text-3xl">{epoch.title}</h2>
        <p className="mt-1 text-ink/70">{epoch.years}</p>
      </div>

      {/* Tidslinje-container med vertikal linje */}
      <div className="relative">
        {/*
          Linje: till vänster på mobil, centrerad på desktop.
          left-3 = halva bredden på dot-kolumnen (1.5rem) på mobil.
          md:left-1/2     = exakt mitten av containern på desktop.
        */}
        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-ink/25 -translate-x-1/2" />

        {events.map((event) => {
          const landmark = isLandmark(event, query)
          const side = landmark
            // z-10: kortet täcker linjen, som annars syns genom hörnen
            ? 'md:relative md:z-10 md:col-start-1 md:col-span-3 md:pl-0'
            : narrow++ % 2 === 0 ? 'md:col-start-1 md:flex md:justify-end md:pl-0 md:pr-4' : 'md:col-start-3 md:pl-4'

          return (
            <Fragment key={event.id}>
              <Marks marks={marks.filter((m) => m.at === event.id && !m.after)} />
              <div
                /*
                  Grid på mobil:  [1.5rem dot-kolumn | 1fr kort-kolumn]
                  Grid på desktop:[1fr vänster | 2rem dot-kolumn | 1fr höger]
                  Kortet finns en gång och flyttas mellan kolumnerna med CSS.
                  Förut låg det två gånger (en mobil- och en desktopkopia), och
                  vreds telefonen med modalen öppen gick fokus tillbaka till den
                  kopia som just gömts, alltså till body.
                */
                className="grid grid-cols-[1.5rem_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] mb-5 items-start md:mb-8"
              >
                {/* Dot, centrerad i sin kolumn. Ett brett kort täcker linjen, så där behövs ingen. */}
                <div className={`col-start-1 md:col-start-2 row-start-1 flex flex-col items-center pt-5 ${landmark ? 'md:hidden' : ''}`}>
                  <div className="w-3 h-3 rounded-full bg-accent border-2 border-white relative z-10" />
                </div>

                {/* Mobil: alltid höger. Desktop: varannan till vänster, stor bild över hela bredden */}
                <div className={`col-start-2 row-start-1 pl-3 ${side}`}>
                  <EventCard event={event} query={query} born={born} onOpen={onOpen} />
                </div>
              </div>
              <Marks marks={marks.filter((m) => m.at === event.id && m.after)} />
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
