// Kontroll av src/data/events.schema.json.  Kör:  node scripts/test_schema.js
//
// Schemat är till för editorn (VS Code stryker under fel medan man skriver).
// Här prövas att det säger det som står i CONTEXT.md: datafilen går igenom,
// och de fel schemat ska fånga fälls. Validatorn nedan kan bara de nyckelord
// schemat använder och kastar på alla andra, så att schemat inte kan börja
// lita på något som den här kontrollen inte prövar.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const read = (p) => JSON.parse(readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf-8'))
const schema = read('../src/data/events.schema.json')
const events = read('../src/data/events.json')

const TYPE = {
  string: (v) => typeof v === 'string',
  integer: Number.isInteger,
  array: Array.isArray,
  object: (v) => v !== null && typeof v === 'object' && !Array.isArray(v),
}
const NOTES = ['$schema', 'title', 'description']

// Returnerar felen som text, tom lista när värdet följer schemat.
function errors(s, v, at = 'events') {
  const out = []
  for (const [key, rule] of Object.entries(s)) {
    if (NOTES.includes(key) || key === 'properties' || key === 'items') continue
    if (key === 'type') { if (!TYPE[rule](v)) out.push(`${at}: ska vara ${rule}`) }
    else if (key === 'enum') { if (!rule.includes(v)) out.push(`${at}: "${v}" är inte ett av ${rule.join(', ')}`) }
    else if (key === 'pattern') { if (!new RegExp(rule).test(v)) out.push(`${at}: "${v}" följer inte ${rule}`) }
    else if (key === 'minLength') { if (v.length < rule) out.push(`${at}: får inte vara tom`) }
    else if (key === 'required') { for (const k of rule) if (!(k in v)) out.push(`${at}: ${k} saknas`) }
    else if (key === 'dependencies') { for (const [k, need] of Object.entries(rule)) if (k in v) for (const n of need) if (!(n in v)) out.push(`${at}: ${k} kräver ${n}`) }
    else if (key === 'additionalProperties') { for (const k of Object.keys(v)) if (!(k in s.properties)) out.push(`${at}: okänt fält ${k}`) }
    else throw new Error(`nyckelordet ${key} prövas inte av test_schema.js`)
  }
  if (out.length) return out
  if (s.properties) for (const [k, sub] of Object.entries(s.properties)) if (k in v) out.push(...errors(sub, v[k], `${at}.${k}`))
  if (s.items) v.forEach((item, i) => out.push(...errors(s.items, item, `${at}[${item?.id ?? i}]`)))
  return out
}

assert.deepEqual(errors(schema, events), [], 'events.json ska följa schemat')

// Varje fel schemat finns till för ska fällas. En kopia av första händelsen
// med bild ändras på en punkt i taget.
const good = events.find((e) => e.image)
const broken = (change) => {
  const copy = structuredClone(good)
  change(copy)
  return errors(schema, [copy]).length
}
assert.equal(broken(() => {}), 0)
assert.ok(broken((e) => (e.size = 'big')), 'okänd size')
assert.ok(broken((e) => (e.epoch = 'folkhemmet')), 'okänd epoch')
assert.ok(broken((e) => (e.country = 'Sverige')), 'country med versal')
assert.ok(broken((e) => (e.links[0].type = 'wikipedia')), 'okänd länktyp')
assert.ok(broken((e) => (e.links[0].url = 'www.exempel.se')), 'länk utan http eller https')
assert.ok(broken((e) => (e.id = '1919-rösträtt')), 'id med ö')
assert.ok(broken((e) => (e.id = '1919 rostratt')), 'id med blanksteg')
assert.ok(broken((e) => delete e.imageCredit), 'bild utan kredit')
assert.ok(broken((e) => delete e.imageCredit.by), 'kredit utan upphovsman')
assert.ok(broken((e) => (e.imageCredit.by = '')), 'kredit med tom upphovsman')
assert.ok(broken((e) => delete e.imageCredit.source), 'kredit utan källa')
assert.ok(broken((e) => (e.year = '1898')), 'år som text')
assert.ok(broken((e) => (e.titel = 'x')), 'felstavat fält')
assert.ok(broken((e) => delete e.title), 'titel saknas')

console.log('schemat: alla kontroller OK')
