// Snabbkoll på rutan och kortet.  Kör:  node scripts/test_components.js
//
// Vite läser JSX-filerna åt node, så inget testramverk och ingen webbläsare
// behövs. Det som kräver en riktig sida (fokus, rullning) prövas inte här.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

// Sidans adress och historik, som komponenterna läser redan när de laddas.
let calls = []
globalThis.location = { hash: '', pathname: '/tidslinje/', search: '' }
globalThis.history = {
  state: null,
  pushState(state, _, url) { this.state = state; calls.push(`push ${url}`) },
  replaceState(state, _, url) { this.state = state; calls.push(`replace ${url}`) },
  back() { calls.push('back') },
}

const vite = await createServer({ server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom', logLevel: 'error' })
try {
  const { default: Modal } = await vite.ssrLoadModule('/src/components/Modal.jsx')
  const { default: events } = await vite.ssrLoadModule('/src/data/events.json')

  // Rutan: komponenten körs inne i en rendering (krokarna kräver det) och
  // hanterarna på den mörka ytan anropas som webbläsaren skulle göra.
  let closed = 0
  let backdrop
  const Probe = () => {
    backdrop = Modal({ event: events[0], onClose: () => closed++ }).props
    return null
  }
  renderToStaticMarkup(createElement(Probe))
  const outside = {}
  const press = (from, detail) => {
    closed = 0
    backdrop.onPointerDown({ target: from, currentTarget: outside })
    backdrop.onClick({ target: outside, currentTarget: outside, detail })
    return closed
  }
  assert.equal(press(outside, 1), 1, 'ett klick utanför stänger rutan')
  assert.equal(press({}, 1), 0, 'text som markeras i rutan och släpps utanför stänger inte')
  assert.equal(press(outside, 2), 0, 'andra klicket i ett dubbelklick på kortet stänger inte')

  // Kortet: alla storlekar säger vad som hände, hela meningen, med och utan sökord.
  const { default: EventCard } = await vite.ssrLoadModule('/src/components/EventCard.jsx')
  const escape = (text) => renderToStaticMarkup(text)
  const card = (event, query) => renderToStaticMarkup(createElement(EventCard, { event, query }))
  for (const event of events) {
    for (const query of ['lagen', ' ']) {
      const html = card(event, query)
      assert.ok(html.includes(`>${escape(event.short)}<`) && !html.includes('line-clamp'), `${event.id}: kort text`)
    }
    // Licensen kräver namn: det står i rutan, inte i kortets text.
    if (event.imageCredit) {
      assert.ok(renderToStaticMarkup(createElement(Modal, { event, onClose() {} })).includes(`>${escape(event.imageCredit.by)}</a>`), `${event.id}: kredit i rutan`)
      assert.ok(!card(event, '').includes(`${escape(event.imageCredit.by)}<`), `${event.id}: kredit på kortet`)
    }
  }

  // De viktigaste händelserna har stor bild med synlig bildtext, men inte vid
  // sökning och aldrig på de mindre korten.
  const { isLandmark } = await vite.ssrLoadModule('/src/shared.jsx')
  for (const event of events) {
    const big = event.size === 'large' && Boolean(event.image)
    assert.equal(isLandmark(event, ' '), big, event.id)
    assert.equal(card(event, '').includes('images/cards/'), big, `${event.id}: stor bild`)
    assert.ok(!card(event, 'lagen').includes('images/cards/'), `${event.id}: stor bild vid sökning`)
    if (big) assert.ok(card(event, 'lagen').includes('images/thumbs/'), `${event.id}: miniatyr vid sökning`)
  }
  assert.ok(card(events.find((e) => e.id === '1931-adalen'), '').includes('Demonstrationståg med fackliga fanor på väg genom Ådalen<'))
  const { default: EpochGroup } = await vite.ssrLoadModule('/src/components/EpochGroup.jsx')
  const layout = (query) => [...renderToStaticMarkup(createElement(EpochGroup, {
    epoch: {}, query, born: null, events: ['medium', 'large', 'medium', 'large', 'large', 'small'].map((size, i) => ({ id: `e${i}`, year: 1900 + i, title: 't', short: 's', size, image: 'images/a.webp' })),
  })).matchAll(/col-start-2 row-start-1 pl-3 [^"]*?md:col-(start-1 md:col-span-3|start-1|start-3)/g)].map((m) => ({ 'start-1': 'vänster', 'start-3': 'höger' })[m[1]] ?? 'hel')
  assert.deepEqual(layout(''), ['vänster', 'hel', 'höger', 'hel', 'hel', 'vänster'], 'kort med stor bild räknas inte i vänster/höger')
  assert.deepEqual(layout('t'), ['vänster', 'höger', 'vänster', 'höger', 'vänster', 'höger'])

  // "I dag": lagkorten säger vad lagen säger nu, med och utan sökord. Andra kort är orörda,
  // och raden ger varken fler sökträffar eller någon ledtråd.
  const { dateText, todayFor } = await vite.ssrLoadModule('/src/today.js')
  for (const event of events) {
    for (const query of ['', 'lagen']) {
      const line = card(event, query).split('I dag:</span> ')
      assert.equal(line.length - 1, todayFor(event.id) ? 1 : 0, `${event.id}: "I dag"`)
      if (todayFor(event.id)) assert.ok(line[1].startsWith(`${todayFor(event.id).short}<`), event.id)
    }
  }
  assert.ok(card(events.find((e) => e.id === '1938-semesterlagen'), 'lagen').includes('25 semesterdagar'))
  const box = (id) => renderToStaticMarkup(createElement(Modal, { event: events.find((e) => e.id === id), onClose() {} }))
  assert.match(box('1938-semesterlagen'), /<a href="https:\/\/www\.riksdagen\.se\/[^"]*_sfs-1977-480\/" target="_blank" rel="noopener noreferrer"[^>]*min-h-\[44px\][^>]*>Semesterlagen 4\u00a0§<\/a>/)
  assert.ok(box('1938-semesterlagen').includes(`Kontrollerat ${dateText(todayFor('1938-semesterlagen').checked)}<`))
  assert.ok(!box('1898-lo').includes('Kontrollerat'))

  // Länkarna i rutan säger vart de går. Två "Läs mer" bredvid varandra gick inte att skilja åt.
  const { linkLabel } = await vite.ssrLoadModule('/src/shared.jsx')
  assert.equal(linkLabel({ type: 'wiki', url: 'https://sv.wikipedia.org/wiki/Arbetsdomstolen_(Sverige)' }), 'Wikipedia: Arbetsdomstolen (Sverige)')
  assert.equal(linkLabel({ type: 'wiki', url: 'https://www.riksdagen.se/sv/' }), 'riksdagen.se')
  for (const { id, links } of events) {
    const names = links.map(linkLabel).filter((name) => name.startsWith('Wikipedia'))
    assert.equal(new Set(names).size, names.length, id)
  }

  // Födelseåret: åldern står på korten från födelseåret och framåt.
  const bornCard = (id, born) => renderToStaticMarkup(createElement(EventCard, { event: events.find((e) => e.id === id), born })).replace(/<[^>]*>/g, '<').replace(/<+/g, '')
  assert.ok(bornCard('1976-mbl', 1975).includes('1976, året du fyllde 1Medbestämmandelagen'))
  assert.ok(bornCard('1974-las-fml', 1974).includes('1974, året du föddesLAS'))
  assert.equal(bornCard('1974-las-fml', 1975), bornCard('1974-las-fml'), 'kort före födelseåret är oförändrade')
  assert.ok(!/fyllde|föddes/.test(bornCard('1976-mbl')), 'utan födelseår står bara årtalet')

  // Elementen i ett ritat träd, utan att gå in i underkomponenterna.
  const walk = (node) => [node].flat(Infinity).flatMap((n) => (n?.props ? [n, ...walk(n.props.children)] : []))
  const render = (Component) => {
    let tree
    renderToStaticMarkup(createElement(() => {
      tree = Component({})
      return null
    }))
    return walk(tree)
  }

  // Spelet: varje lagt kort vibrerar, så det går att räkna läggen.
  const { default: Game } = await vite.ssrLoadModule('/src/components/Game.jsx')
  let placed = 0
  navigator.vibrate = () => placed++
  const game = render(Game)
  const slot = game.find((n) => n.type === 'button')
  slot.props.onClick({ detail: 2 })
  assert.equal(placed, 0, 'andra klicket i ett dubbelklick på "Nästa kort" lägger inget kort')
  slot.props.onClick({ detail: 0 })
  slot.props.onClick({ detail: 1 })
  assert.equal(placed, 2, 'tangentbord (detail 0) och ett klick lägger kortet')
  let stopped = 0
  const panel = game.find((n) => n.props.onClickCapture).props
  for (const detail of [0, 1, 2]) panel.onClickCapture({ detail, stopPropagation: () => stopped++ })
  assert.equal(stopped, 1, 'bara andra klicket i ett dubbelklick stoppas i panelen, så svaret hinner synas')
  const hand = game.find((n) => 'data-hand' in n.props)
  const grab = (isPrimary, pointerId) => {
    let captured = false
    const currentTarget = { getBoundingClientRect: () => ({ left: 0, top: 0, width: 1 }), setPointerCapture: () => (captured = true) }
    hand.props.onPointerDown({ button: 0, isPrimary, clientX: 0, clientY: 0, pointerId, currentTarget })
    return captured
  }
  assert.equal(grab(true, 1), true, 'första fingret tar kortet')
  assert.equal(grab(false, 2), false, 'ett andra finger tar inte över kortet')
  hand.props.onPointerUp({ pointerId: 2 })
  assert.equal(grab(false, 2), false, 'ett andra finger som lyfts släpper inte kortet')
  hand.props.onPointerUp({ pointerId: 1 })
  assert.equal(grab(false, 2), true, 'kortet går att ta medan en tumme vilar på skärmen')

  slot.props.onClick({ detail: 0 })
  assert.equal(grab(false, 3), true, 'ett kort som lagts med tangentbordet hålls inte längre av musen')

  // En miniatyr som inte gick att ladda göms, och hämtas igen när nätet är tillbaka.
  const { hideBroken } = await vite.ssrLoadModule('/src/shared.jsx')
  let online
  let fetched = 0
  globalThis.addEventListener = (type, fn) => { if (type === 'online') online = fn }
  const img = { hidden: false, get src() { return 'a.webp' }, set src(_) { fetched++ } }
  hideBroken({ currentTarget: img })
  assert.equal(img.hidden, true)
  online?.()
  assert.deepEqual([img.hidden, fetched], [false, 1], 'bilden kommer tillbaka med nätet')

  // Tidslinjen: vad som händer med adressen och historiken när rutan öppnas och
  // stängs. Fel här skickar besökaren från sajten eller öppnar fel händelse.
  calls = []
  const { default: Timeline } = await vite.ssrLoadModule('/src/components/Timeline.jsx')
  const opener = (tree) => tree.find((n) => n.props.onOpen).props.onOpen
  const plain = render(Timeline)
  assert.ok(!plain.some((n) => n.type === Modal), 'ingen hash, ingen ruta')
  opener(plain)(events[0])
  assert.deepEqual(calls, [`push #${events[0].id}`], 'att öppna lägger ett steg i historiken')

  // Inne via en direktlänk: rätt ruta, och inget steg att backa över.
  calls = []
  location.hash = `#${events[3].id}`
  history.state = null
  const direct = render(Timeline)
  const modal = direct.find((n) => n.type === Modal)
  assert.equal(modal.props.event.id, events[3].id)
  modal.props.onClose()
  assert.deepEqual(calls, ['replace /tidslinje/'], 'en direktlänk får inte backa ut från sajten')

  // Öppnad från ett kort: stängning backar, en gång, och en ruta som öppnas
  // innan bakåtsteget kommit fram får vänta.
  calls = []
  history.state = { modal: true }
  const fromCard = render(Timeline)
  const close = fromCard.find((n) => n.type === Modal).props.onClose
  close()
  close()
  opener(fromCard)(events[5])
  assert.deepEqual(calls, ['back'])

  // Sökning och spelomgång finns kvar när spelet öppnas, stängs och sidan laddas om.
  const { keep, back } = await vite.ssrLoadModule('/src/keep.js')
  location.hash = ''
  history.state = { game: true }
  keep({ query: 'strejk 1909', country: 'sverige' })
  assert.deepEqual(history.state, { game: true, kept: { query: 'strejk 1909', country: 'sverige' } }, 'steget behåller vad det är')
  assert.equal(render(Timeline).find((n) => n.type === 'input').props.value, 'strejk 1909')

  // Platsen på sidan sparas när rullningen stannat och kommer tillbaka vid omladdning.
  const { keepPlace, restorePlace, pushView } = await vite.ssrLoadModule('/src/keep.js')
  const moved = {}
  const jumps = []
  globalThis.addEventListener = (type, fn) => { moved[type] = fn }
  globalThis.scrollTo = (_, y) => jumps.push(y)
  globalThis.scrollY = 14708
  let cards = {} // id och avstånd till skärmens överkant
  const el = (id) => ({ id, getBoundingClientRect: () => ({ top: cards[id] }) })
  globalThis.document = { querySelectorAll: () => Object.keys(cards).map(el), getElementById: (id) => (id in cards ? el(id) : null) }
  history.state = { game: true }
  keepPlace()
  restorePlace()
  assert.deepEqual(jumps, [], 'ett första besök rullar inte')
  for (const type of ['scroll', 'popstate']) {
    history.state = { game: true }
    moved[type]?.()
    await new Promise((done) => setTimeout(done, 400))
    assert.deepEqual(history.state, { game: true, y: 14708, card: undefined }, type)
  }
  restorePlace()
  location.hash = '#1898-lo'
  restorePlace()
  location.hash = ''
  assert.deepEqual(jumps, [14708], 'omladdning rullar tillbaka, men inte förbi en direktlänk')
  // Förbundets panel och märken är borta efter omladdning: samma kort ska stå på samma ställe ändå.
  cards = { a: -900, b: -200, c: 300 }
  pushView('game')
  assert.deepEqual(history.state, { game: true, y: 14708, card: { id: 'b', top: -200 } })
  cards = { a: -2100, b: -1400, c: -900 }
  restorePlace()
  assert.equal(jumps.pop(), 14708 - 1200, 'panelen på 1200 px är borta')
  cards = {}
  restorePlace()
  assert.equal(jumps.pop(), 14708, 'kortet finns inte i vyn: platsen i pixlar gäller, som i en flik från före ändringen')
  delete globalThis.document

  // Födelseåret följer med på samma sätt, och märket står en gång, på rätt plats.
  const { default: Born } = await vite.ssrLoadModule('/src/components/Born.jsx')
  keep({ query: '', country: 'alla', born: '1975' })
  assert.equal(render(Timeline).find((n) => n.type === Born).props.value, '1975')
  // Ett halvskrivet år i ett lämnat fält ska få svar, inte tystnad.
  const field = (value) => renderToStaticMarkup(createElement(Born, { value, events, onChange() {}, onOpen() {} }))
  for (const text of ['75', '197', ' 197']) assert.ok(field(text).includes('Skriv ett år mellan'), `"${text}" ger felmeddelandet`)
  for (const text of ['', '  ', '1975']) assert.ok(!field(text).includes('Skriv ett år mellan'), `"${text}" ger inget felmeddelande`)
  const rights = field('1975').split('<li').slice(1)
  assert.deepEqual(rights.map((li) => li.includes('I dag:')), [true, true, false, true, true, true], 'alla utom sjukförsäkringen säger vad lagen säger nu')
  const marks = () => [...renderToStaticMarkup(createElement(Timeline)).matchAll(/här föds du|<button id="([^"]+)"/g)].map((m) => m[1] ?? 'märke')
  const at = marks()
  assert.equal(at.filter((m) => m === 'märke').length, 1)
  assert.equal(at[at.indexOf('märke') + 1], '1976-mbl')
  assert.ok(at[at.indexOf('märke') - 1].startsWith('1974-'))
  // Födelseår och förbund är hopfällda, men öppna när ett år följt med.
  const folded = () => !renderToStaticMarkup(createElement(Timeline)).includes('<details open=""')
  assert.ok(!folded())
  // Genvägarna till epokerna: bara de som har synliga händelser, och ingen rad för en enda.
  const shortcuts = () => (renderToStaticMarkup(createElement(Timeline)).match(/<nav.*?<\/nav>/)?.[0].split('<button').length ?? 1) - 1
  assert.equal(shortcuts(), 3)
  keep({ query: 'teslastrejken', born: '' })
  assert.ok(folded())
  assert.equal(shortcuts(), 0)
  keep({ query: '1909', born: '2022' })
  assert.ok(!marks().includes('märke'), 'inget märke när ingen synlig händelse är senare')
  keep({ query: '', born: '1899' })
  assert.ok(!marks().includes('märke'), 'inget märke för ett år utanför gränserna')
  keep({ query: 'strejk 1909', country: 'sverige', born: '' })

  // Förbundet: valet får aldrig hamna i historiken eller adressen (känslig personuppgift).
  const { default: Union } = await vite.ssrLoadModule('/src/components/Union.jsx')
  const { default: unions } = await vite.ssrLoadModule('/src/data/unions.json')
  history.state = null
  keep({ query: '', country: 'alla', born: '' })
  calls = []
  const before = JSON.stringify(history.state)
  let chosen
  renderToStaticMarkup(createElement(() => {
    chosen = walk(Timeline({}))
    const { union, onChange } = chosen.find((n) => n.type === Union).props
    if (!union) onChange('if-metall') // React ritar om med valet, som när besökaren väljer
    return null
  }))
  const { union: picked, marked } = chosen.find((n) => n.type === Union).props
  assert.equal(picked.name, 'IF Metall')
  assert.equal(marked, true)
  const drawn = renderToStaticMarkup(createElement('div', null, chosen.filter((n) => n.type === EpochGroup)))
  assert.deepEqual([...drawn.matchAll(/data-union-mark[^>]*>(\d+)/g)].map((m) => m[1]), ['1888', '1891', '1993', '1994', '2006'])
  assert.deepEqual([calls, JSON.stringify(history.state)], [[], before], 'valet lämnar inga spår')
  // Effekter körs inte här, så det som Timeline sparar läses ur källkoden.
  const saved = readFileSync(new URL('../src/components/Timeline.jsx', import.meta.url), 'utf-8').match(/keep\(.*?\)/g)
  assert.deepEqual(saved, ['keep({ query, country, born: bornText })'], 'förbundet får inte sparas')
  // Rutan som öppnas med ett förbund valt lägger ett steg: inte heller där.
  opener(chosen)(events[0])
  assert.ok(!/metall|union|forbund/i.test(JSON.stringify([history.state, calls])), 'inget om förbundet i steget')
  assert.equal(render(Timeline).find((n) => n.type === Union).props.union, undefined, 'valet är borta när sidan laddas om')
  const panel2 = (props) => renderToStaticMarkup(createElement(Union, { events, onChange() {}, onOpen() {}, ...props }))
  assert.ok(panel2({ union: undefined }).includes('autoComplete="off"'))
  assert.ok(!panel2({ union: undefined }).includes('<h2'), 'ingen panel utan val')
  for (const u of unions) {
    const html = panel2({ union: u, marked: true })
    assert.equal(html.includes('Händelser i tidslinjen'), u.events.length > 0, u.id)
    assert.equal(html.split('rel="noopener noreferrer"').length - 1, u.sources.length, u.id)
    assert.ok(!html.includes('disabled=""'), u.id)
  }
  assert.ok(panel2({ union: unions[0], marked: false }).includes('disabled=""'), 'inget att visa när sökningen inte ger något')
  keep({ query: 'strejk 1909', country: 'sverige', born: '' })

  const { newGame, place, rightIndex } = await vite.ssrLoadModule('/src/game.js')
  const start = newGame(events)
  const played = place(start, rightIndex(start.timeline, start.deck[0]))
  keep({ round: { game: played, revealing: false, epoch: '' } })
  assert.equal(render(Game).find((n) => n.type?.name === 'HandCard').props.event, start.deck[1], 'omgången fortsätter på nästa kort')
  history.state = { game: true }
  keep({})
  assert.equal(history.state.kept.round.game, played, 'ett äldre steg i historiken får den senaste omgången')
  history.replaceState = () => { throw new Error('SecurityError') }
  keep({ query: 'las' })
  assert.equal(render(Timeline).find((n) => n.type === 'input').props.value, 'las', 'nekar webbläsaren gäller minnet')

  // Kurvan: svaret får inte stå i sidan förrän besökaren har gissat.
  const { default: Curve } = await vite.ssrLoadModule('/src/components/Curve.jsx')
  const { EMPTY, KNOTS, SEGMENTS, decimal } = await vite.ssrLoadModule('/src/curve.js')
  const later = SEGMENTS.flat().filter(([year]) => year > 1920).map(([, value]) => decimal(value))
  const curve = (saved) => {
    keep({ curve: saved })
    return renderToStaticMarkup(createElement(Curve))
  }
  for (const guess of [EMPTY, KNOTS.map(() => 50)]) {
    const hidden = curve({ guess, revealed: false })
    assert.ok(!hidden.includes('<table') && !hidden.includes('Längst ifrån'), 'ingen tabell och inget facit före svaret')
    assert.deepEqual(later.filter((value) => hidden.includes(value)), [], 'inga värden efter 1920 före svaret')
    assert.equal(hidden.split('<path').length - 1, guess === EMPTY ? 1 : 2, 'bara den givna linjen och gissningen är ritade')
    assert.equal(hidden.includes('Visa hur det gick'), guess !== EMPTY)
  }
  const shown = curve({ guess: KNOTS.map(() => 50), revealed: true })
  assert.deepEqual(later.filter((value) => !shown.includes(`${value} %`)), [], 'tabellen har alla värden efter svaret')
  assert.ok(shown.includes('Längst ifrån: 1990. Du trodde 50\u00a0%, det var 81\u00a0%.'))
  assert.ok(!shown.includes('data-draw'), 'det går inte att rita efter svaret')
  assert.ok(!shown.includes('Du föds'))
  keep({ born: '1975' })
  assert.ok(renderToStaticMarkup(createElement(Curve)).includes('Du föds 1975'))
  keep({ born: '' })

  // Reglaget står på 50 från början. Ett tryck där ändrar inget värde, så webbläsaren skickar ingen change.
  keep({ curve: undefined })
  let slider
  renderToStaticMarkup(createElement(() => {
    const input = walk(Curve({})).find((n) => n.props.id === 'ar-1930')
    if (!slider) input.props.onPointerUp?.({ target: { value: '50' } })
    slider = input
    return null
  }))
  assert.equal(slider.props['aria-valuetext'], '50 procent', 'ett tryck på reglagets utgångsläge räknas')

  // Arbetsåret: öppnar på det första steget, som är ungefärligt, med källor och tabell.
  const { default: Worktime } = await vite.ssrLoadModule('/src/components/Worktime.jsx')
  const { SOURCES: hourSources, STEPS } = await vite.ssrLoadModule('/src/worktime.js')
  const opened = renderToStaticMarkup(createElement(Worktime))
  assert.deepEqual([...opened.matchAll(/data-bar="(\d+)"/g)].map((m) => m[1]), ['1880', '2964'], 'besökarens stapel först, sedan arbetarens')
  assert.ok(opened.indexOf('id="egna-timmar"') < opened.indexOf('data-bar='), 'det egna året fylls i först')
  for (const { url } of hourSources) assert.ok(opened.includes(`href="${url}"`), url)
  assert.equal(opened.split('<th scope="row"').length - 1, STEPS.length, 'tabellen har alla steg')
  assert.ok(!opened.includes('2\u00a0964'), 'ett ungefärligt år visas inte som exakt')
  assert.ok(opened.includes('ungefär 1\u00a0080 timmar mer än du'))
  // Utan reserverad plats flyttade felet sidan mitt i ett klick, och klicket gick förlorat.
  for (const id of ['egna-timmar', 'egna-dagar']) assert.match(opened, new RegExp(`<p id="${id}-fel"[^>]*min-h-10`), id)

  // Strejkkartan: öppnar på hela perioden utan vald ort, och sparar inget om orten.
  const { default: StrikeMap } = await vite.ssrLoadModule('/src/components/StrikeMap.jsx')
  assert.ok(renderToStaticMarkup(createElement(StrikeMap)).includes('Hämtar kartan'))
  const { default: StrikeMapView } = await vite.ssrLoadModule('/src/components/StrikeMapView.jsx')
  const mapped = renderToStaticMarkup(createElement(StrikeMapView))
  assert.ok(mapped.includes('Välj en ort för att se dess år.') && !mapped.includes('Närmaste orter'))
  assert.ok(mapped.includes('aria-valuetext="Till och med 1938: 8\u00a0546 kända arbetsnedläggelser"'))
  assert.ok(mapped.includes('93 av 8\u00a0546 arbetsnedläggelser'))
  const mapSource = ['StrikeMap', 'StrikeMapView'].map((name) => readFileSync(new URL(`../src/components/${name}.jsx`, import.meta.url), 'utf-8')).join('')
  assert.ok(!/keep\(|replaceState|pushState|Storage|geolocation/.test(mapSource), 'orten får inte sparas')
  // Datan får inte hamna i tidslinjens första laddning.
  assert.ok(!/^import .*(strikes|StrikeMapView)/m.test(['App.jsx', 'components/StrikeMap.jsx'].map((f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf-8')).join('\n')))

  // Två snabba bakåt hade lämnat sajten.
  calls = []
  let arrived
  globalThis.addEventListener = (type, fn) => { if (type === 'popstate') arrived = fn }
  back()
  back()
  assert.deepEqual(calls, ['back'])
  arrived()
  back()
  assert.deepEqual(calls, ['back', 'back'])
} finally {
  await vite.close()
}

console.log('komponenterna: alla kontroller OK')
