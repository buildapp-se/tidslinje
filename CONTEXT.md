# Project context

## Product intent

En visuell tidslinje över svensk arbetarrörelse och arbetsrätt, med länkar vidare
till Wikipedia, LO Play och poddavsnitt. Den ska gå att bläddra i, inte läsas som
en artikel.

## Architecture

- React med Vite och Tailwind, byggs och serveras som statisk sajt via GitHub Pages
  under `buildapp.se/tidslinje/`.
- Innehållet ligger i `src/data/events.json`. Där finns 77 händelser fördelade på
  tre epoker.
- Fyra komponenter: `Timeline` hämtar och sorterar, `EventCard` visar kortet i tre
  storlekar, `Modal` visar lång text och stor bild, `EpochGroup` grupperar per epok.
- Alla kort visar årtal, rubrik och hela den korta texten. Händelser med `size: large` och bild visas med stor bild och en rad om vad bilden föreställer (fotograf och licens står i rutan):
  över hela bredden från 768 px, överst i kortet på mobil. Regeln är
  `isLandmark()` i `src/shared.jsx`, som `EventCard` och `EpochGroup` delar. Med
  sökord blir de vanliga små kort, så att träffarna går att överblicka.
  Bilden kommer från `public/images/cards/` (`cardSrc()`), gjord av `save_card()`
  i `scripts/download-images.py`: högst 640x400, breda bilder beskärs till 8:5,
  höga och de i `WHOLE_CARD` behålls hela. `test_helpers.py` fäller en stor
  händelse utan kortbild.
- `src/shared.jsx` håller det som kort och modal måste vara överens om: `imgSrc()`
  som hanterar Vite base-URL, och länkikonerna. Låg tidigare som dubbletter i båda
  komponenterna.
- `src/components/Epochs.jsx` är genvägarna till epokerna, en rad som ligger klistrad
  överst och markerar epoken man är i. Knappar, inte `#`-länkar: adressens `#` är
  händelsens direktlänk. Raden visar bara epoker med synliga händelser.
  `scroll-padding-top` i `index.css` är radens höjd.
- Sidhuvudet har en huvudknapp, spelet. De andra vyerna är länkar, och födelseår och
  förbund ligger hopfällda i `Timeline` (öppna när ett födelseår följt med i `keep`).
- `src/search.js` innehåller `filterEvents()`, alltså fritextsökningen och
  områdesfiltret. Filen är ren JavaScript utan JSX och utan Vite-beroenden, just
  för att `node scripts/test_search.js` ska kunna köra den utan testramverk.
  `Timeline` äger sökläget och filtrerar innan händelserna delas per epok, så en
  epok utan träffar försvinner av sig själv.
- `src/game.js` och `src/components/Game.jsx` är spelet "Lägg kortet rätt" (efter
  Hitster): en händelse visas utan årtal och ska läggas på rätt plats i en växande
  tidslinje. Tio kort per omgång, rätt kort stannar, fel kort läggs åt sidan, samma
  år räknas som rätt åt båda håll. Händelser med årtalet i titeln spelas inte.
  Kortet dras med Pointer Events (mus och touch, inget bibliotek) eller läggs
  via tryckplatser, som också bär tangentbord och skärmläsare. Efter varje kort
  visas facit: vid fel både var kortet lades och var det hörde hemma (`last.index`
  och `last.right` från `place()`). Facit har en knapp "Läs mer" som öppnar
  samma `Modal` som tidslinjen, och slutskärmen listar de fel lagda korten
  (`missed` från `place()`), vart och ett en väg in i rutan. Före första
  kortet och efter omgången går det att välja en epok; då delas bara den
  epokens kort ut (27, 30 och 18 spelbara, en omgång kräver 11).
  Reglerna är ren JavaScript som `search.js` och körs av `node scripts/test_game.js`.
  `App.jsx` växlar mellan tidslinje och spel. Spelet är ett eget steg i
  historiken utan egen adress, så bakåtknappen stänger det.
- `src/born.js` och `src/components/Born.jsx` är födelseåret: fältet i det
  hopfällda blocket öppnar en panel med sex rättigheter (`MILESTONES`) och hur de
  förhåller sig till besökarens födelseår. `EpochGroup` sätter märket "här föds
  du" före den första synliga händelsen efter året, och `EventCard` skriver
  "året du fyllde N" från födelseåret och framåt. Tillåtna år är 1920 till året
  före den sista händelsen. Panelen räknar alltid på alla händelser, märket
  följer sökning och filter. Skriv aldrig "du var N år" (födelsedagen är okänd)
  eller att en rättighet "gällde": en del händelser är daterade efter beslutet.
- `src/data/today.json` och `src/today.js` är "I dag": vad lagen säger nu, för 22 lag-
  och avtalshändelser. En rad kan höra till flera händelser (semestern skrivs en gång).
  Kortet och födelseårets panel visar `short`, rutan och händelsesidan `long`, paragrafen
  som länk till riksdagen.se och kontrolldatumet. Sökningen letar inte i raderna.
  Varje rad har `quotes`, ordagranna citat ur lagtexten som aldrig visas:
  `npm run check:laws` jämför dem med riksdagens text. Skriv vad lagen säger, aldrig råd
  ("du har rätt till") eller "gäller alla", och skriv ingen rad ur minnet: läs
  paragrafen, lägg in citatet och sätt `checked` till dagen du läste den.
- `src/data/unions.json`, `src/unions.js` och `src/components/Union.jsx` är
  förbundsvalet: 21 förbund i LO, TCO och Saco, när de bildades och vad de växte
  fram ur, som panel och som märken i tidslinjen. Ett steg med `label` får ett
  märke, namnbyten får oftast inget. `placeMarks()` sätter både förbundens märken
  (före första synliga händelsen samma år eller senare, annars sist) och "här föds
  du". Varje steg ska ha stöd i en av förbundets `sources`. Säger källorna olika
  årtal skrivs det ut eller utelämnas.
  **Integritetsregel:** facktillhörighet är en känslig personuppgift (GDPR artikel
  9) och kursdatorer delas. Valet ligger bara i `Timeline`s state: aldrig i
  `keep.js`, `history.state`, adressen, lagring eller statistik. Skriv aldrig "ditt
  förbund" och fråga aldrig vilket besökaren tillhör. Därför är valet borta efter
  omladdning, och `integritet.html` stämmer utan ny version.
- `src/curve.js` och `src/components/Curve.jsx` är "Rita kurvan": besökaren ritar
  hur stor andel av löntagarna som var med i facket efter 1920, och sedan ritas
  den riktiga kurvan över gissningen. Elva år (`KNOTS`) gissas, med pekare i
  diagrammet eller med reglage. Siffrorna (`SEGMENTS`) är ett litet urval ur
  Anders Kjellbergs tabell 42; rapportens villkor tillåter inte att materialet
  sprids vidare, så utöka inte till hela tabellen. Serierna räknar olika och
  ritas med glapp, aldrig ihop. I rapportens PDF-text glider kolumn 4 mot åren
  1978 till 2000: läs den på sidbilden. Före svaret får varken tabellen eller
  värden efter 1920 stå i sidan (`test_components.js`). `App.jsx` öppnar den som
  spelet (`history.state.curve`), och `src/reading.js` delas av alla tre vyerna: händelsens
  ruta som ett steg i historiken.
- `src/worktime.js` och `src/components/Worktime.jsx` är "Arbetsåret": besökaren fyller
  först i sina timmar och semesterdagar, väljer ett av nio år från omkring 1915 till 1978
  (`STEPS`) och ser två staplar, "Du" och "Arbetaren", med skillnaden i en mening. Skalan
  är densamma för alla år. Stegen är lästa i SOU 2001:91; årssumman räknas alltid ut,
  timmar gånger 52 minus semesterveckorna. Källan säger "omkring 57 timmar i mitten på
  1910-talet", så det steget (`approx`) visas alltid med "omkring" och avrundat till tiotal.
  Året och de egna talen sparas med flit inte i `keep.js`: då stämmer `integritet.html`
  utan ny version. Vyn ligger i historiken som de andra (`history.state.worktime`).
  `src/chartSize.js` mäter diagramytan åt kurvan och strejkkartan.
- `src/strikes.js`, `src/components/StrikeMap.jsx` och `StrikeMapView.jsx` är
  "Strejkkartan": kända strejker och lockouter per ort 1859 till 1938, med sökning,
  karta, årsreglage och uppspelning. `src/data/strikes.json` görs av
  `scripts/build_strikes.py` ur Lunds universitets datamängd hos DataverseNL (CC0) och
  Natural Earth, för hand och inte i bygget; ändra aldrig filen för hand. `StrikeMap`
  hämtar vyn och datan först när den öppnas. Skriv alltid "kända": listan är inte
  fullständig, och brister i källan står under "Om siffrorna". Orten och året sparas
  med flit inte i `keep.js`, som i arbetsåret, och vyn frågar aldrig efter enhetens plats.
- `src/keep.js` håller sökord, område, födelseår, spelomgång och ritad kurva i `history.state`, så att de
  överlever ett besök i spelet eller tidslinjen och en omladdning. Varje
  historiksteg bär en kopia och minnet är facit.
  `keepPlace()` i samma fil sparar hur långt ner på sidan besökaren är
  (`history.state.y`) och vilket kort som stod där (`card`), eftersom webbläsarens
  egen återställning (avstängd, `scrollRestoration`) oftast kommer innan React har
  ritat tidslinjen. `restorePlace()` går på kortet: förbundets panel och märken är
  borta efter omladdning och efter en annan vy. Nya vyer öppnas med `pushView()`.
- `scripts/prerender.js` körs sist i `npm run build:gh` och skriver en ren
  HTML-sida per händelse till `dist/h/{id}/index.html` samt `dist/sitemap.xml`,
  eftersom appen ritar all text med JavaScript och sökmotorer och
  länkförhandsvisningar annars bara ser en tom sida. Sidan har titel, lång
  text, bild med kredit, källor, egna `og:`-taggar och en länk till
  händelsens direktlänk i tidslinjen. Ingen React och inget paket; sidans
  CSP står i skriptet. `node scripts/test_prerender.js` prövar mallen.
- `scripts/download-images.py` hämtar och konverterar bilder samt skriver
  `image` och `imageCredit` i `events.json`, och skapar 128 px miniatyrer i
  `public/images/thumbs/` (`save_thumb()`). Kort och spel visar miniatyren via
  `thumbSrc()`, bara modalen laddar hela 800 px-bilden; `test_helpers.py` fäller
  en bild utan miniatyr. `scripts/test_helpers.py` kontrollerar
  skriptets textparsning och datafilens invarianter.

```mermaid
graph LR
  USER[Webbläsare]

  subgraph LOCAL["Lokalt"]
    DL[scripts/download-images.py]
    DATA[src/data/events.json]
    BUILD[vite build --mode gh]
  end

  SRC[Wikimedia Commons och svenska museer]

  subgraph WEB["buildapp.se/tidslinje"]
    APP[React-app]
    TL[Timeline]
    GAME[Lägg kortet rätt]
    CURVE[Rita kurvan]
    WORK[Arbetsåret]
    MAP[Strejkkartan]
    IMG[public/images]
  end

  LINKS[Wikipedia, LO Play, poddar]

  SRC --> DL
  DL --> DATA
  DL --> IMG
  DATA --> BUILD
  BUILD -->|gh-pages-grenen| APP
  USER --> APP
  APP --> TL
  APP --> GAME
  APP --> CURVE
  APP --> WORK
  APP --> MAP
  TL --> LINKS
```

## Stack

- Frontend: React 19, Vite, Tailwind 4
- Kod: JavaScript (JSX), Python för bildskriptet
- Data: `src/data/events.json`, ingen backend
- Tester: `npm test` (node-skript med assert och `scripts/test_helpers.py`), inget testramverk; `npm run check:links` för länkarna och `npm run check:laws` för "I dag", kräver nät
- Deploy: `npm run deploy` bygger och pushar `dist/` till grenen `gh-pages`; `git push` driftsätter inget
- Hosting: GitHub Pages, buildapp.se/tidslinje

## Constraints

- Händelsens `id` måste vara ren ASCII. Bildfilen döps efter id:t, och å, ä och ö
  har orsakat renderingsproblem förut. Ett id med icke-ASCII gör dessutom att
  nedladdningsskriptet aldrig hittar den redan hämtade filen.
- Varje publicerad bild måste ha `imageCredit`. Bilderna kommer från Wikimedia
  Commons och är nästan alltid CC BY eller CC BY-SA, vilket kräver att
  upphovsmannen namnges. Kan upphovsmannen inte beläggas publiceras inte bilden.
- Hellre ingen bild än en missvisande. En bild som föreställer fel organisation,
  fel land eller fel årtionde gör tidslinjen otillförlitlig.
- `vite.config.js` har en `base` som måste matcha reponamnet, annars bryts alla
  relativa sökvägar i produktion.
- Ingen backend. All data är statisk JSON i bygget.
- Innehållspolicyn (CSP) ligger som `<meta>`: i `vite.config.js` för appen
  (bara vid bygge) och direkt i `public/integritet.html`. En ny extern resurs,
  till exempel ett typsnitt eller en bild från en annan värd än https, kräver
  att policyn utökas. Cloudflares beacon är tillåten där.

## Epoker

Namnges och definieras i `src/epochs.js` i konstanten `EPOCHS`, som tidslinjen och spelet delar.

| Slug | Titel | År |
|---|---|---|
| `informera-och-agitera` | Informera och agitera | 1846-1931 |
| `folkhemmet-och-valfardsstaten` | Folkhemmet och välfärdsstaten | 1932-1983 |
| `forvaltande` | Förvaltande | 1985-2026 |

## Datamodell

Datafilen är `src/data/events.json` och redigeras för hand i en texteditor.
`src/data/events.schema.json` beskriver fälten nedan, och
`.vscode/settings.json` pekar VS Code på det, så att fel stryks under medan
man skriver. `scripts/test_schema.js` prövar schemat mot datafilen.

```json
{
  "id": "1898-lo",
  "year": 1898,
  "title": "LO bildas",
  "epoch": "informera-och-agitera",
  "country": "sverige",
  "size": "large",
  "short": "Kort beskrivning, visas på kortet",
  "long": "Lång text, visas i modalen",
  "tags": ["organisation", "bildande"],
  "persons": [],
  "links": [
    { "type": "podcast", "url": "https://..." },
    { "type": "video", "url": "https://..." },
    { "type": "wiki", "url": "https://..." }
  ]
}
```

| Fält | Värden |
|---|---|
| `size` | `large`, `medium`, `small` |
| `country` | `sverige`, `världen` |
| `links[].type` | `podcast`, `video`, `wiki` |
| `epoch` | se epoktabellen ovan |

**Bildregel:** börjar `image` med `http` tolkas det som extern URL, annars som
`public/images/{image}`. Fältet är valfritt och utelämnas när ingen bild finns.
Filnamnet är alltid `images/{id}.webp`.

**Bildkredit:** följer med varje `image` och visas som bildtext i modalen.

```json
"imageCredit": {
  "caption": "Vad bilden faktiskt föreställer, på svenska",
  "by": "Upphovsman, Licens",
  "source": "https://commons.wikimedia.org/wiki/File:..."
}
```

`caption` kan vara tom när motivet inte går att fastställa, men `by` och `source`
måste finnas. Bildtexten skrivs på svenska och ska vara ärlig: många bilder är
tidstypiska illustrationer, inte foton av själva händelsen.

## Design

- Accentfärg dämpad tegelröd `#B0342B`, definierad som `--color-accent` i `@theme` i `src/index.css` (Tailwind 4, ingen `tailwind.config.js`).
- Bakgrund varm krämvit `#EFEBE4` (`cream`), kort i vitt (`paper`).
- Loggan är inline SVG i `src/components/Logo.jsx`, horisontell variant.
- Typografi: Archivo i all text (variabel, `public/fonts/archivo-latin.woff2`), Fraunces 500
  bara i loggan. Båda är loggans egna, självhostade (OFL, latin-delmängden från Google
  Fonts) och förladdade i `index.html`. `logo-fraunces.woff2` är skuren till loggans
  bokstäver. Ändras loggans text, gör om den i `public/fonts`:
  `uvx --from fonttools[woff] pyftsubset fraunces-500-latin.woff2 --text="Arbetarrörelsens" --flavor=woff2 --output-file=logo-fraunces.woff2`
- Det som ska synas mest är årtalen: Archivo 800 i rött, sidans enda stora färg. Rött
  betyder årtal eller något att trycka på. Rubriker är svarta.
- En ytreceptur: vitt, 8 px hörn, tunn kant, ingen skugga. Skugga har bara det som ligger
  ovanpå något (rutan, spelets klistrade panel, kortet man drar). Helrunt är val och märken.
- Brödtext 16 px, hjälptext lägst 14 px, diagramtext 12 px. Dämpad text är `ink` med lägre
  alfa, inte en egen grå. Vänsterställt; på dator står epokrubriken mitt på linjen.
- Inte tillbaka utan skäl: röd kant på ena sidan av korten, streck under rubriker, versal
  spärrad text, pilar i knappar, ikoner på korten (`RULEBOOK.md` i webbverkstad, avsnitt 11).
- Tre kortstorlekar styrda per händelse i JSON. Modal öppnas vid klick på kort.

## Målgrupp

Fackmedlemmar, kursdeltagare i fackliga kurser och fackligt nyfikna. De kan
kontexten och behöver inte grunderna förklarade.

## Important decisions

- Innehåll ligger i JSON, inte i komponenter, så att en händelse kan läggas till
  utan att röra kod. Regeln gäller **händelserna**, inte gränssnittets egna
  strängar. Rubrik, ingress, sökfältets etikett och knapptexter står i
  komponenterna, och ska göra det: sajten har ett språk och ingen översättning,
  så ett strängregister vore ett extra led utan mottagare.
- Epokerna är tre och namngivna, vilket styr både gruppering och layout.
- Alternerande vänster och höger på desktop, men allt till höger på mobil.
- Ikonerna för podcast, video och wiki är egna SVG i `src/components/icons.jsx`
  (emojin byttes 2026-09-08, se BACKLOG).
- Inga UI-bibliotek utöver Tailwind.
- `persons`-fältet finns i JSON men ingen personsida byggs.
- Sökningen matchar år, titel, kort text, lång text och taggar. Den normaliserar
  bort diakriter, så `jamstalldhet` hittar `jämställdhet`. Flera sökord smalnar
  av träffmängden i stället för att vidga den. Korta bokstavsord är förkortningar:
  ett eller två tecken måste vara ett helt ord (`LO`, `AD`, `EU`), tre tecken en
  ordbörjan (`LAS`, och `str` medan man skriver). Fyra och fler, och siffror,
  matchar var som helst, så `strejk` hittar `storstrejken`. Skiljetecken runt ett
  sökord räknas inte (`LO, SAF`), men inne i ordet gör de det (`12,5`).
- Sökläget, födelseåret och den ritade kurvan (sedan 2026-12-29) och spelomgången lever bara i fliken (`history.state`, sedan
  2026-12-28). Ingen URL-parameter: en delad länk ska visa hela tidslinjen, inte
  någon annans filtrering. Ingen `localStorage` eller `sessionStorage`: det
  lovar `integritet.html`. "Börja om" i spelet ger en ny omgång. Att omgång och
  sökning finns kvar är ett förval, Patrik har inte svarat och kan ändra det.
- Undantaget är en enskild händelse (sedan 2026-12-03): `#id` sist i adressen
  öppnar händelsens ruta ovanpå hela tidslinjen, och rutan har en knapp som
  kopierar den adressen. Att öppna en ruta lägger ett steg i webbläsarens
  historik, så bakåtknappen stänger rutan i stället för att lämna sajten.
  Reglerna ligger i `src/link.js` (`node scripts/test_link.js`), `Timeline`
  äger historiken. Sökning, filter och spelet står fortfarande utanför adressen.
- Projektet är både ett lärprojekt och en riktig publicering. Begriplighet
  prioriteras över snabbhet.

## Environments and operations

Driftsättning är två separata steg, och `git push` är inte ett av dem:

1. `git push` till `main` sparar källkoden. Det driftsätter ingenting.
2. `npm run deploy` stannar om `origin/main` har commits som saknas lokalt
   (`check:fresh`) eller om `npm test` faller. Sedan bygger det med `--mode gh`, skriver händelsesidorna
   (`scripts/prerender.js`) och pushar `dist/` till grenen `gh-pages`, som är
   den GitHub Pages faktiskt serverar.

`npm test` kör tretton kontroller: `node scripts/test_search.js` för sökningen,
`node scripts/test_game.js` för spelets regler, `node scripts/test_schema.js`
för schemat, `node scripts/test_link.js` för direktlänkarna,
`node scripts/test_born.js` för födelseåret,
`node scripts/test_unions.js` för förbunden och märkenas plats,
`node scripts/test_curve.js` för kurvans siffror och poäng,
`node scripts/test_worktime.js` för arbetsårets steg, summor och jämförelse,
`node scripts/test_strikes.js` för strejkkartans summor, sökning, tryck och namn,
`node scripts/test_today.js` för "I dag"-raderna,
`node scripts/test_prerender.js` för händelsesidorna,
`node scripts/test_components.js` för rutan, kortet, spelets tryck och
tidslinjens historik (JSX läst via Vite, ingen webbläsare) och
`python scripts/test_helpers.py` för datafilen och skripten. Inget
testramverk är installerat, och behövs inte för tretton filer med `assert`.

`npm run check:links` (`scripts/check_links.py`) provar alla länkar och
bildkällor i `events.json`, källorna i `unions.json` och lagarna i `today.json` mot nätet och står därför utanför `npm test`. Den
skiljer på död (404), spärrad för skript (403, öppna i webbläsare) och osäker
(5xx, prova igen), och avslutar med fel bara när något är dött.

`npm run check:laws` (`scripts/check_laws.py`) fäller när ett citat saknas i lagtexten, står i flera paragrafer
eller lagen är upphävd, och nämner beslutade ändringar som inte börjat gälla. Den ser
ändrad ordalydelse, inte ett nytt undantag i en annan paragraf. Den är inte schemalagd:
kör den till exempel vid årsskiftet.

Sajten ligger på `buildapp.se/tidslinje/`. Ingen backend, inga hemligheter, inga
migreringar. Arbetslistan står i `BACKLOG.md` och läget i `HANDOFF.md`.

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.

- OWASP Top 10: 2026-12-23, pass, every source file read in full by Claude (round 3): no HTML injection sinks, eval, storage, cookies, fetches or postMessage; hash and search input only compared, never rendered as HTML; event page text escaped (tested); external links opened in new tabs use noopener; no secrets in the tree; npm audit 0; meta CSP with script-src on app, event pages, integritet.html and 404. Access control, authentication and SSRF do not apply (static site, no accounts, no backend)
- Headers: 2026-12-23, pass, 6 of 6 on buildapp.se/tidslinje; the CSP header itself has no script-src (shared zone rule), the meta CSP on every page does
- Search Console: 2026-09-15, warn, unknown to Google, now in submitted buildapp.se sitemap
- TLS: 2026-12-23, pass, SSL Labs A+ on all 4 endpoints of buildapp.se, TLS 1.3 negotiated, HSTS 180 days
- Lighthouse: 2026-12-23, pass, live after deploy, median of 3 mobile runs: timeline 97/100/100/100, integritet.html and event page h/1898-lo 100 on all (event page was 82 on performance before the layout shift fix)
- Markup: 2026-12-23, pass, html-validate 0 findings and 0 broken links on timeline, integritet.html and h/1898-lo
- UX: 2026-11-24, pass, 6 of 6 script checks pass with --interact on timeline and integritet.html after the fix (integritet.html logo link was 31 px), screenshot review of timeline, search, empty state, modal and a whole game round at 390 and 1440 px: no findings (2026-09-16: pass, 5 of 6)
- npm audit: 2026-12-23, pass, 0 (2026-11-24, pass, 0 in production, 0 in the dev chain (2026-10-27: pass, 0; 2026-11-17 had 9 high in picomatch, advisory no longer matches))
- Secrets: 2026-09-24, pass, gitleaks 0 findings in 43 commits
- Actions: 2026-09-24, n/a, no GitHub Actions workflows
- WCAG 2.2 AA: 2026-11-25, pass, axe 4.14.0 0 violations live on buildapp.se/tidslinje (timeline, game, modal, integritet.html, 404; 390 and 1440 px), before and after the speed pass (2026-11-04: pass, axe 4.14.0 0 violations on local build (timeline, modal, game, integritet.html; 390 and 1280 px), keyboard pass of the modal done; not run against live
- Headers (automated): 2026-10-27, pass, 6 of 6 on buildapp.se/tidslinje, Observatory B+ on buildapp.se
- Secrets (automated): 2026-10-06, pass, 2 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/tidslinje.json
- Actions (automated): 2026-10-06, n/a, no GitHub Actions workflows; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/tidslinje.json
- Markup (automated): 2026-10-27, pass, 1 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-27-markup-w/tidslinje.json
- Speed: 2026-11-25, pass, live Playwright at 390 px with 4x CPU and Slow 4G: timeline first load 782 KB to 177 KB, LCP 1520 ms to 1316 ms (text, not an image), CLS 0; at 1440 px 1611 KB to 216 KB, LCP 328 to 348 ms; later the same day Google Fonts self-hosted (integritet.html FCP 1164 to 704 ms locally, 720 ms live; logo font ready 5234 to 1041 ms locally, same throttling); open: hashed assets cached only 4 h (GitHub Pages)
- WCAG 2.2 AA (automated): 2026-12-23, needs-review, axe 4.14.0 0 violations on local build (timeline, modal, game, integritet.html, two event pages, 404; 393 and 1280 px); contrasts axe could not judge computed by hand, lowest 5,24:1; manual WCAG review not redone
- OG image: 2026-10-25, pass, 1200x630 PNG, https://buildapp.se/tidslinje/og.png
- Database: 2026-10-25, none, static site
- ZAP baseline: 2026-10-27, n/a, static site on GitHub Pages with no server, cookies or forms; headers, TLS and markup are covered by their own columns, so a passive ZAP scan would repeat them
- Dependabot: 2026-10-29, pass, 0 open alerts
- Mutation: 2026-11-24, pass, Stryker 92,62 % (90,68 %) on src/search.js and src/game.js (slotLabel and verdict moved in from Game.jsx and tested), 11 surviving mutants reviewed, all equivalent; download-images.py is Python and not covered by Stryker
- internet.nl: 2026-12-23, warn, web 73 % on buildapp.se: no DNSSEC, HSTS under one year, old ciphers allowed, no CAA; zone settings shared by the whole domain
- Git history: 2026-12-23, warn, public repo, `git log --all -p` searched: no personnummer, phone numbers or household names found; the owner's private email is author on 65 older commits (105 newer use noreply), removing it needs a history rewrite, not done
