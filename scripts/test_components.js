// Snabbkoll på rutan och kortet.  Kör:  node scripts/test_components.js
//
// Vite läser JSX-filerna åt node, så inget testramverk och ingen webbläsare
// behövs. Det som kräver en riktig sida (fokus, rullning) prövas inte här.
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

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

  // Kortet: vid sökning visas hela texten, annars kunde ordet som gav träffen
  // ligga på en bortkapad rad. Utan sökning hålls korten nere vid två rader.
  const { default: EventCard } = await vite.ssrLoadModule('/src/components/EventCard.jsx')
  const card = (event, query) => renderToStaticMarkup(createElement(EventCard, { event, query }))
  for (const event of events) {
    assert.ok(!card(event, 'lagen').includes('line-clamp'), `${event.id}: kapad text vid sökning`)
    assert.equal(card(event, ' ').includes('line-clamp-2'), event.size !== 'small', event.id)
  }
} finally {
  await vite.close()
}

console.log('komponenterna: alla kontroller OK')
