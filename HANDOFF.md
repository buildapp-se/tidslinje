---
schemaVersion: 1
status: active
currentGoal: "Tidslinjen är komplett nog att användas i kurs, 77 händelser varav 70 med bild, alla med källa."
nextAction: "Bildfrågan är avgjord 2026-12-29 och väntar inte på Patrik. En agent kan söka fri bild till de sju händelser som saknar en, skälen står i NO_AUTO_IMAGE."
blockers: []
reviewedAt: 2026-12-31
---
**2026-11-17:** uppdateringsrundan: `npm update` inom intervallen (vite 8.3.8, plugin-react 6.3, tailwind 4.3.5), pushat till main, sajten omdeployad. `npm audit` 9 high före och efter: alla är picomatch <=4.0.7 (ingen fixad version finns) bakom vite och gh-pages, se BACKLOG. Inga majors utestående.

**2026-11-02:** kontaktadressen är nu `kontakt@buildapp.se` (förut `kontakt@orgutveckling.se`). Integritetstexten version 1.2.

# Handoff: tidslinje

## 2026-12-31: designgenomgång, grenen `design/2026-12-31` (worktree `C:/dev/_wt/tidslinje-1231`)

Klar. Hela sajten jämförd med regelboken i webbverkstad, och fynden i "Granskning utan
bakgrund 2026-12-31" kontrollerade och rättade. Reglerna för utseendet står under "Design" i
CONTEXT, fynden i BACKLOG. Arbetsårets upplägg är orört, men har fått det nya typsnittet. Inte
provat på riktig telefon eller skärmläsare.

**Val tagna åt Patrik:** (1) spelet är huvudknappen. (2) Kortare namn på de andra: "Rita
medlemskurvan", "Jämför arbetsåret", "Se strejkkartan". (3) Archivo ur loggan i all text.

## 2026-12-31: Arbetsåret ombyggt, och en granskning utan bakgrund (klart, på main)

Patrik tyckte att vyn var för svart och svår att jämföra i. Det egna året fylls i först, och
två staplar jämför "Du" med "Arbetaren". Se "Arbetsåret 2026-12-29" i BACKLOG. Fynden från
granskningen av hela sajten står i "Granskning utan bakgrund 2026-12-31", inget av dem är byggt.

## 2026-12-30: granskning av "I dag", grenen `forska18-prov/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230ir`)

Klar. Använt i Chromium och WebKit vid 393 och 1280 px, hela diffen läst (inget
ovidkommande i den) och alla 16 rader jämförda med lagtexten. Två fel rättade: raden
om styrelseplatser saknade ett villkor, och lagkontrollen kunde missa en ändring. Se
"I dag på lagkorten 2026-12-30" i BACKLOG. Inte provat på riktig telefon eller
skärmläsare.

## 2026-12-30: "I dag" på lagkorten, grenen `forska18/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230i`)

Klar. 22 lag- och avtalskort säger vad lagen säger nu, med paragraf, länk och
kontrolldatum i rutan. Se "I dag på lagkorten 2026-12-30" i BACKLOG, reglerna för
raderna i CONTEXT. Inte provad i WebKit, Firefox, på riktig telefon eller med
skärmläsare.

**Val tagna åt Patrik:** (1) ordet "I dag:", och raden på alla sex semesterkorten.
(2) Sökningen letar inte i raderna. (3) Lagkontrollen `npm run check:laws` körs för
hand, inte på schema.

## 2026-12-30: strejkkartan granskad och publicerad, grenen `forska15-prov/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230fr`)

Klar. En fjärde aktivitet i sidhuvudet: sök en ort eller tryck på Sverigekartan och se
kända strejker och lockouter 1859 till 1938. Webbläsarkontrollen som saknades är gjord,
fyra fel är rättade och datan är byggd om från källan med samma resultat. Se
"Strejkkartan 2026-12-30" i BACKLOG, reglerna i CONTEXT. Inte provad på riktig telefon
eller skärmläsare.

**Val tagna åt Patrik:** (1) knapptexten "Karta: strejkade de på din ort?", och två
kolumner med knappar på telefon. (2) Orten och året glöms vid omladdning och när vyn stängs.

## 2026-12-30: Teslastrejken rättad, strejkkartan parkerad, grenen `forska15/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230f`)

`2023-tesla` säger nu att strejken avslutades 19 augusti 2026 utan kollektivavtal.
Strejkkartan byggdes men parkerades utan webbläsarkontroll; publicerad senare samma dag,
se ovan.

## 2026-12-30: granskning av förbundsvalet, grenen `forska13-prov/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230dr`)

Klar. Använt i Chromium och WebKit vid 393 och 1280 px, hela diffen läst (inget
ovidkommande i den) och de 21 förbundens årtal jämförda med de angivna källorna, utan
avvikelse. Ett fel rättat: med ett förbund valt hamnade man på fel ställe i
tidslinjen efter omladdning och efter spelet. Se "Välj ett förbund 2026-12-30" i
BACKLOG. Inte provad på riktig telefon eller skärmläsare. Texten på
`2023-tesla` rättades senare samma dag (BACKLOG).

## 2026-12-30: välj ett förbund, grenen `forska13/2026-12-30` (worktree `C:/dev/_wt/tidslinje-1230d`)

Klar. En lista under födelseåret: välj ett av 21 förbund och se när det bildades,
vad det växte fram ur och var i tidslinjen det hände. Detaljer under "Välj ett
förbund 2026-12-30" i BACKLOG, reglerna i CONTEXT (läs integritetsregeln innan du
rör valet). Inte provad på riktig telefon eller skärmläsare.

**Val tagna åt Patrik:** (1) urvalet på 21 förbund, utan ST. (2) Valet glöms vid
omladdning och när man öppnar spelet, kurvan eller arbetsåret, eftersom
facktillhörighet är en känslig uppgift. (3) Namnbyten står i panelen men får
oftast inget märke i tidslinjen.

## 2026-12-29: granskning av stora bilder, grenen `forska9-prov/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229kr`)

Klar. Använt i Chromium och WebKit, hela diffen läst (inget ovidkommande i den).
Ett äldre fel rättat, som den längre sidan gjorde värre: omladdning hamnade
oftast överst. Se "Stora bilder 2026-12-29" i BACKLOG. Inte provad på riktig
telefon. Öppet åt Patrik: krediten på `1919-rostratt` och integritetstexten 1.7.

## 2026-12-29: stora bilder i tidslinjen, grenen `forska9/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229k`)

Klar. De 35 händelserna med `size: large` och bild visar den stort direkt i
tidslinjen. Mätvärden och avsteg under "Stora bilder 2026-12-29" i BACKLOG,
regeln i CONTEXT. Inte provad på riktig telefon eller skärmläsare.

**Val tagna åt Patrik:** (1) vilka händelser som är stora: de som redan hade
`size: large`. (2) Vid sökning visas de som små kort. (3) Bildtext och kredit
syns på kortet, högst tre rader.

## 2026-12-29: Patriks svar om bilderna, grenen `svar/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229q`)

Klar. Patrik svarade "välj själv, gör så att det blir bäst" på frågan om
ändringarna från 2026-09-08 och de elva bilderna från 2026-12-23. Beslut:
allt ligger kvar, elva bilder är beskurna om och `1995-eu` har en ny bild.
Skäl och bild för bild under "Patriks svar 2026-12-29" i BACKLOG.

## 2026-12-29: granskning av arbetsåret, grenen `forska6-prov/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229ir`)

Klar. Använt i Chromium och WebKit vid 393, 1280 och 320 px, hela diffen läst
(inget ovidkommande i den) och de nio stegen jämförda med SOU 2001:91. Två fel
rättade: ett felmeddelande flyttade sidan så att nästa klick gick förlorat, och
veckotalet saknade tusentalsmellanrum. Se "Arbetsåret 2026-12-29" i BACKLOG.
Öppet åt Patrik: de egna talen försvinner även efter ett besök i tidslinjen.

## 2026-12-29: arbetsåret, grenen `forska6/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229i`)

Klar. En tredje aktivitet i sidhuvudet: arbetsåret som 52 staplar, nio steg från
omkring 1915 till 1978, och besökarens eget år ovanpå. Detaljer under
"Arbetsåret 2026-12-29" i BACKLOG, reglerna i CONTEXT. Inte provad på riktig
telefon, projektor eller skärmläsare.

**Val tagna åt Patrik:** (1) knapptexten "Jämför: ditt arbetsår och 1915 års", och
tre knappar under varandra på telefon. (2) "Fyll i ditt eget år, eller det ni vill
ha." bjuder in till samtal om kortare arbetstid. (3) Skillnaden mot 1915 avrundas
till tiotal, eftersom källan säger "omkring". (4) Reglaget och de egna talen
försvinner vid omladdning.

## 2026-12-29: granskning av rita kurvan, grenen `forska4-prov/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229gr`)

Klar. Använt i Chromium och WebKit vid 393 och 1280 px, hela diffen läst (inget
ovidkommande i den) och varje siffra i `SEGMENTS` jämförd med källans sidor. Två
fel rättade: reglagen gick inte att sätta på 50 med ett tryck, och siffrorna 1
till 3 i facit såg ut att höra till gissningen. Se "Rita kurvan 2026-12-29" i
BACKLOG.

## 2026-12-29: rita kurvan, grenen `forska4/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229g`)

Klar. En andra aktivitet bredvid spelet: besökaren ritar hur stor andel av
löntagarna som var med i facket efter 1920 och ser sedan den riktiga kurvan.
Detaljer under "Rita kurvan 2026-12-29" i BACKLOG, reglerna i CONTEXT. Touch är
bara provad emulerad, inte på en riktig telefon.

**Val tagna åt Patrik:** (1) knapptexten "Rita: hur många var med i facket?" och
platsen bredvid spelet. (2) Händelserna i facit säger bara siffrorna, inte att
händelsen orsakade ändringen. (3) Integritetstexten är version 1.6.

## 2026-12-29: granskning av födelseåret, grenen `forska2-prov/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229er`)

Klar. Använt i Chromium och WebKit vid 393 och 1280 px och hela diffen läst:
inget ovidkommande i den. Ett fel rättat: ett halvskrivet år gav inget svar.
Öppet åt Patrik: om panelen ska få en knapp ner till märket, se "Födelseår
2026-12-29" i BACKLOG.

## 2026-12-29: födelseår i tidslinjen, grenen `forska2/2026-12-29` (worktree `C:/dev/_wt/tidslinje-1229e`)

Klar. Skriver besökaren sitt födelseår visar tidslinjen vad som hände före och
efter: panel, märke i linjen och ålder på korten. Detaljer under "Födelseår
2026-12-29" i BACKLOG, reglerna i CONTEXT.

**Val tagna åt Patrik:** (1) de sex rättigheterna i panelen, en lista i
`src/born.js`. (2) Kort före födelseåret är oförändrade. (3) Året ligger i
`history.state` som sökningen, så på en delad kursdator finns det kvar tills
fliken stängs eller besökaren tar bort det. Integritetstexten är version 1.5.

## 2026-12-28: spelomgång och sökning finns kvar, grenen `kvot/2026-12-28` (worktree `C:/dev/_wt/tidslinje-1228b`)

Klar. Bakåtknappen stänger spelet, och omgången och sökningen överlever ett
besök i tidslinjen och en omladdning. Detaljer under "Kvotbatch 2026-12-28" i
BACKLOG.

**Val tagna åt Patrik:** (1) omgång och sökning finns kvar, eftersom inget då
går förlorat; han kan vända på det. (2) De ligger i `history.state`, inte i
`localStorage`, eftersom integritetstexten lovar det; stycket är omskrivet
(version 1.4) och bör läsas av honom. (3) En färdig omgång visar resultatet när
spelet öppnas igen, tills man trycker "Spela igen".

## 2026-12-23: round 6, fault injection, grenen `kvot6/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223aa`)

Klar. Bildskriptet skriver inte längre över ändringar i `events.json` som görs
medan det kör, `npm run deploy` stannar i en gammal kopia och när testerna
faller, miniatyrerna kommer tillbaka när nätet gör det, och två mindre fel i
spelet är rättade. Detaljer under "Kvotbatch 2026-12-23, omgång 6" i BACKLOG.
Öppet åt Patrik: om en påbörjad spelomgång ska finnas kvar efter ett besök i
tidslinjen. Huvudkopian `C:/dev/tidslinje` behöver `git pull`.

## 2026-12-23: round 5 review, grenen `kvot5/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223q`)

Klar. Oberoende granskning av dagens 26 commits mot gårdagens bygge. Två fel som
dagens ändringar orsakade är rättade (kortet gick inte att dra med en tumme på
skärmen, rutans bild blev lägre på låga breda skärmar) och ett äldre
dubbelklicksfel i spelet. Inget återställt. Detaljer under "Kvotbatch
2026-12-23, omgång 5" i BACKLOG.

## 2026-12-23: kvotbatch omgång 4, grenen `kvot4/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223i`)

Klar. Sajten använd som en besökare; fem fel i ruta, sökning och spel rättade,
de tre obekräftade sakuppgifterna belagda och omskrivna, och ett komponenttest
(`scripts/test_components.js`) tillagt. Detaljer under "Kvotbatch 2026-12-23,
omgång 4" i BACKLOG. Öppet åt Patrik: årtalet på `1962-forskola` och epokens
slutår 2026. Diffen är granskad av samma agent som skrev den: verktyget för en
separat granskare fanns inte i sessionen.

## 2026-12-23: kvotbatch omgång 3, grenen `kvot3/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223f`)

Hela projektet läst, sju rättningar med en commit var, detaljer under
"Kvotbatch 2026-12-23, omgång 3" i BACKLOG: spelets svar syns på låga skärmar,
sökningen tål skiljetecken, fem sakfel i händelserna, bildskriptet tappar inte
krediten efter ett avbrott och `Uppdatera mera.ps1` stannar när pull misslyckas.
Tre uppgifter i händelserna och epokens slutår 2026 står öppna. Diffen är
granskad av samma agent som skrev den: verktyget för en separat granskare fanns
inte i sessionen.

## 2026-12-23: kvotbatch omgång 2, grenen `kvot2/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223c`)

Detaljer under "Kvotbatch 2026-12-23, omgång 2" i BACKLOG. Förslagen i listan
var redan byggda. Händelsesidornas text hoppar inte längre när bilden laddas,
vite och plugin-react är uppdaterade, och granskningsraderna i CONTEXT är
mätta på nytt utom Search Console, som väntar på Patriks inloggning.

## 2026-12-23: kvotbatch, grenen `kvot/2026-12-23` (worktree `C:/dev/_wt/tidslinje-1223a`)

Detaljer under "Kvotbatch 2026-12-23" i BACKLOG. Elva händelser fick bild (70 av
77), rutans bild är högre på bred skärm så att huvuden inte skärs av, sajten har
en `apple-touch-icon`, och `buildapp.se/robots.txt` pekar ut händelsesidornas
sitemap (repot buildapp-se.github.io, `0bfd65f`).

**Val tagna åt Patrik:** fem bilder visar en person med en roll i händelsen,
fotad ett annat år, som Reinfeldt och Littorin redan gör. SJ:s företagsnämnd
står på 1973 fast lagen gällde aktiebolag; bildtexten säger vad det är.

**Sök museibilder så här:** K-samsöks öppna API (`kulturarvsdata.se/ksamsok/api`,
`method=search`, `recordSchema=presentation`) ger licens, fotograf och bildlänk
för de flesta museer. Digitalt museums eget API med nyckeln `demo` omdirigerar
numera till dokumentationen och sajten svarar 403 för skript.

## 2026-12-09: nattpass natt13, grenen `natt13/2026-12-09` (worktree `C:dev_wt	idslinje-1209g`)

Tomma lägen och fellägen, inga agentpunkter i BACKLOG. Två rättningar, en
commit var, detaljer under "Nattpass 2026-12-09, natt13" i BACKLOG: platshållaren
ber om omladdning efter 8 s om appens JavaScript aldrig kommer fram (förut
"Laddar tidslinjen …" för evigt), och bilder som inte laddas när nätet gått
döljs i kort, spel och ruta i stället för trasiga ramar. Verdiktskriptet
(utanför repot, Chromium och WebKit vid 390 och 1440 px) föll före och går
igenom efter. `npm test` och `npm run build:gh` gröna.

## 2026-12-09: nattpass natt10, grenen `natt10/2026-12-09` (worktree `C:\dev\_wt\tidslinje-1209d`)

Klar. Två rättningar, en commit var, detaljer i BACKLOG (WebKit-punkten under
Nattpass 2026-12-09 och avsnittet Nattpass 2026-12-09, natt10): en ruta som
öppnas medan föregående rutas `history.back()` är på väg ställs i kö till
`popstate` (felet fanns i alla tre motorerna när stängning och öppning sker i
samma uppgift), och `index.html` visar "Laddar tidslinjen …" i stället för en
vit sida på långsamt nät. Firefox vid 360 och 390 px, tangentbordets
fokusmarkering och Slow 3G genomgångna. `npm test` och `npm run build:gh`
gröna, kontrollskripten (utanför repot) föll före och går igenom efter.
Pushat till `main` och driftsatt med `npm run deploy`.

## 2026-12-09: nattpass, grenen `natt7/2026-12-09` (worktree `C:\dev\_wt\tidslinje-1209a`)

Inga agentpunkter i BACKLOG. Headless genomgång i Chromium och WebKit vid 360,
390 och 1440 px och vid 200 % text på 360 px gav två fynd, en commit var,
detaljer under "Nattpass 2026-12-09" i BACKLOG: "Rensa sökning och filter" fick
44 px tryckyta, och långa ord bryts nu i rutan, epokrubriken och spelets omdöme
vid förstorad text (stängknappen hamnade utanför skärmen i 16 rutor). Vid vanlig
textstorlek byte-identiskt mot live. Ett WebKit-lopp med `history.back()` står
som P3, inte rättat. `npm test` och `npm run build:gh` gröna.

## 2026-12-08: nattpass, andra varvet, grenen `natt5/2026-12-08` (worktree `C:\dev\_wt\tidslinje-1208q`)

Fortfarande inga agentpunkter i BACKLOG. Headless genomgång (Chromium och
WebKit, 390 och 1440 px, alla rutor och alla händelsesidor) gav två fynd i
sökfältet, en commit var, detaljer under "Nattpass 2026-12-08, andra varvet" i
BACKLOG: träffräknarens status-region finns nu före första sökningen, och Enter
i sökfältet fäller ner telefonens tangentbord. `npm test` och `npm run build:gh`
gröna; kontrollskriptet (utanför repot) föll före och går igenom efter.

## 2026-12-08: nattpass, grenen `natt2/2026-12-08` (worktree `C:\dev\_wt\tidslinje-1208m`)

Inga agentpunkter i BACKLOG, så appen gicks igenom headless (Chromium och
WebKit, 390 och 1440 px). Tre fynd rättade, en commit var, detaljer i BACKLOG
under Nattpass 2026-12-08: integritetslänk på händelsesidorna och 404-sidan
(beaconen mäter där), kopieringskvittot följde med till en ny händelse, och
fokus hamnade på `body` när en ruta från direktlänk stängdes. `npm test` och
`npm run build:gh` gröna; verdiktskripten (utanför repot) föll mot live före
och går igenom lokalt efter.

## 2026-12-03: godkända förslag, grenen `ja/2026-12-03` (worktree `C:\dev\_wt\tidslinje-1203b`)

Klar. De fem förslag Patrik godkände 2026-12-02 är byggda, en commit per
förslag (`a246698` till `9464c8c`), pushade till `main` och driftsatta med
`npm run deploy`. Verifierat live på buildapp.se/tidslinje med Playwright
(Chromium, 390 och 1440 px); skripten ligger utanför repot.

- **Schema för `events.json`** (14f461b57b7222e3): `src/data/events.schema.json`,
  utpekat av `.vscode/settings.json` (undantaget ur `.gitignore`). Datafilen
  är en lista och kan inte bära `$schema` själv. `scripts/test_schema.js`
  prövar att datafilen går igenom och att 14 olika fel fälls.
  **Inte provat i VS Code**, bara att schemat säger rätt sak.
- **Länkkontroll** (99ac3b70108db561): `npm run check:links`, utanför
  `npm test`. Körd 2026-12-03: 190 adresser, 189 ok, 0 döda, 1 osäker
  (gutenberg.org 503, samma som 2026-11-24).
- **Direktlänk** (9cd95b7c168cf9c5): `#id` öppnar händelsens ruta, "Kopiera
  länk" i rutan, bakåtknappen stänger rutan. Beslutet i CONTEXT är omskrivet
  med en enskild händelse som undantag. Korten har nu `id`.
- **Spelet** (dcdf9c4faaf3fbb4): "Läs mer" i facit, "Korten du missade" på
  slutskärmen, epokval före och efter omgången. `EPOCHS` flyttad till
  `src/epochs.js`.
- **Sida per händelse** (7d578e2e460a2d21): `scripts/prerender.js` sist i
  `build:gh` skriver `dist/h/{id}/index.html` och `dist/sitemap.xml`.

**Val tagna åt Patrik.** (1) Schemats `id` är strängare än "ASCII": bara a-z,
siffror och bindestreck, vilket alla 77 följer och vilket gör id:t säkert i en
adress. (2) Länkar får vara `http`, eftersom en redan är det (fhp.nu).
(3) Epokvalet är en vanlig listruta ("Spela med"), inte knappar: fyra knappar
tog tre rader på en telefon. Den syns inte mitt i en omgång, så ett byte kan
inte nolla en påbörjad omgång. (4) "Kopiera länk" kopierar `#id`-adressen
till tidslinjen, inte den nya HTML-sidan `/h/{id}/`; det är HTML-sidan som
ger rätt rubrik och bild i en chatt. (5) Händelsesidorna har eget enkelt
utseende i sajtens färger, som 404-sidan, och visar hela bilden obeskuren.
(6) Rutan i spelet lägger inget steg i historiken: bakåtknappen i spelet
lämnar fortfarande sajten (öppen punkt i BACKLOG).

**Kvar åt Patrik.** Google hittar inte `sitemap.xml` av sig själv: den måste
skickas in i Search Console eller stå som en `Sitemap:`-rad i
`buildapp.se/robots.txt` (annat repo). Delningsbilden är händelsens
`.webp`; hur den visas i en chatt är inte provat. Riktig telefon är inte
provad (bakåtknapp och kopiering).

## 2026-12-02: funktionspass, grenen `feat/2026-12-02` (worktree `C:\dev\_wt\tidslinje-1202a`)

Klar, ingen produktkod ändrad. Elwyn-dash `docs/proposals.json` har elva
förslag för tidslinje, alla utan svar (inget `ja`), och inget av dem är byggt.
De öppna punkterna i BACKLOG är alla Patriks: bildval och licens (tre
punkter), tillbakaknappen (rör beslutet om URL), Cloudflares cacheregel och
de tre bildkrediterna. Volympunkten har inget att göra förrän datan växer.
Nästa pass har arbete först när ett förslag fått `ja`.

## 2026-11-25: språk- och inställningspass, grenen `prefs/2026-11-25` (worktree `C:\dev\_wt\tidslinje-1125t`)

Klar. Pushat till `main` (`5840c89`) och driftsatt med `npm run deploy`,
verifierat live. Svensk text i källan läst, sedan Playwright med mörkt läge, reducerad
rörelse, 200 % text (1280 och 390 px) och tvingade färger. Detaljer i BACKLOG
under Språk- och inställningspass 2026-11-25.

- **Språkfel** i `events.json`: lettiskt, Lavalmålet, extraval, nedbantat,
  Per Albin Hansson, två engelska bildkrediter.
- **200 % text vid 390 px**: loggan, filtren, korten och spelets kort
  spillde över eller fick en bokstav per rad; spelpanelen var klistrad och
  högre än skärmen, så platserna gick inte att trycka på. Panelen klistras
  nu bara från 36em skärmhöjd, vilket också tar bort den på en telefon på
  tvären (val taget åt Patrik).
- **Tvingade färger**: valt filter syns (Highlight), loggans text syns i
  mörkt högkontrastläge (`CanvasText`).
- Vanlig storlek oförändrad: elementmåtten identiska mot live vid 390 och
  1280 px på tidslinje, spel och integritetssida.
- Live efter deploy: inställningsskriptet 0 fynd, en hel spelomgång med tryck
  vid 200 % och 390 px går igenom (föll före). GitHub Pages-bygget fastnade
  på `building` i 20 minuter; en ny byggbegäran via API:t
  (`POST pages/builds`) gick igenom på en minut.

## 2026-11-25: webbläsarpass, grenen `xb/2026-11-25` (worktree `C:\dev\_wt\tidslinje-1125x`)

Klar. Pushat till `main` (`13646cc`) och driftsatt med `npm run deploy`,
verifierat live. Huvudflödena i WebKit (Playwright, profilen iPhone 13),
Firefox vid 1440 px och Chromium, detaljer i BACKLOG under Webbläsarpass.

- **Lookbehind i sökledtråden** (`src/search.js`): `(?<=[.!?])` kan Safari
  först från 16.4, och i huvudbunten ger den en tom sida på äldre iPhone.
  Nu `replace` plus `split`, samma meningar; `test_search.js` fäller
  lookbehind och jämför mot den gamla delningen. Inte provat i en gammal
  WebKit, bara att bunten live saknar lookbehind och att ledtråden är
  densamma i alla tre motorerna.
- Inga andra skillnader som skadar en användare. iOS är inte testat.

## 2026-11-25: scenariojakt, grenen `scen/2026-11-25` (worktree `C:\dev\_wt\tidslinje-1125c`)

Klar. Pushat till `main` och driftsatt med `npm run deploy`, verifierat live.
Flerstegsscenarier med Playwright mot en lokal server som härmar GitHub Pages
(`max-age=600`, gzip), detaljer i BACKLOG under Scenariojakt 2026-11-25.

- **Fokus efter vriden skärm** (`EpochGroup.jsx`): varje kort fanns i två
  kopior, och stängdes modalen efter att bredden passerat 768 px gick fokus
  till `body`. Nu en kopia, flyttad med CSS; skärmbilder byte-identiska.
- **Kontaktadressen på integritetssidan** syntes som "[email protected]":
  sidans CSP blockerade Cloudflares avkodningsskript. `script-src 'self'`.
- **Självhostade typsnitt** (batch 8-punkten): Google Fonts borta, CSP bara
  `'self'` för typsnitt och stil, integritetstexten version 1.3 utan Google.
- Uppgraderingsscenariot är nu provat: inom cachefönstret har webbläsaren både
  `index.html` och JS cachade och visar det gamla bygget helt, ingen tom sida.

Verifierat: `npm test` och `npm run build` gröna; scenarioskripten (vecka,
två flikar, vridning) gröna lokalt och live; typsnitt laddade utan
konsolfel på app och integritetssida vid 390 och 1440 px live.
Patrik bör läsa: integritetstexten ändrad (Google Fonts-punkten struken).

## 2026-11-25: fart, tillgänglighet och metadata, grenen `speed/2026-11-25` (worktree `C:\dev\_wt\tidslinje-1125s`)

Klar. Pushat till `main` och driftsatt med `npm run deploy`. Mätt live med
Playwright (390 px med 4x CPU och Slow 4G, samt 1440 px) och axe-core 4.14.0
på tidslinje, spel, modal, `integritet.html` och 404.

- **Miniatyrer** (`save_thumb()` i `download-images.py`, `thumbSrc()` i
  `shared.jsx`): korten laddade hela 800 px-bilden för en 64 px-ruta. Live
  första laddning 390 px 782 till 177 KB, 1440 px 1611 till 216 KB; LCP vid
  390 px 1520 till 1316 ms (LCP är text). CLS 0 före och efter.
  `test_helpers.py` fäller en bild utan miniatyr.
- **width/height** på miniatyrerna, **canonical** på startsidan.
- axe 0 violations före och efter, alla vyer, båda bredderna.

Kvar (BACKLOG, Granskning 2026-11-25): assets cachas bara 4 h av GitHub Pages
(Cloudflare-regel vore Patriks beslut), Google Fonts blockerar renderingen.

## 2026-11-24: andra buggjakten, grenen `hunt2/2026-11-24` (worktree `C:\dev\_wt\tidslinje-1124k`)

Klar. Täckte det första passet inte gick: alla 183 externa länkar och
bildkällor (GET, wikilänkarna även mot Wikipedias API för saknade sidor och
grensidor), 404-sidan, datafilens årtal mot epokerna, decimalpunkt och
tusentalsavgränsare i texterna, engelska rester i attribut, sidtitlar, trasiga
bilder, samt laddning med 400 ms fördröjning, blockerade typsnitt och
blockerade bilder (Playwright mot `vite preview --mode gh`, 390 px). Rättat:

- **Tre wikilänkar** (`events.json`): ABF och Arbetsdomstolen gick till
  grensidor, Allmän visstid gav 404.
- **Sakfel i `1908-amalthea`**: en dödad och 23 skadade, inte tre och dussintals.
- **404-sidan** (`public/404.html`): var GitHubs engelska sida.
- **Kortens ikontips** (`EventCard.jsx`): "wiki", "podcast", "video" blev
  `LINK_LABEL`.

Verifierat: `npm test` och `npm run build:gh` gröna, i webbläsaren noll
konsolfel, 0 trasiga bilder av 92, inga engelska tips kvar, 404-sidans länk
leder till tidslinjen. Live efter `npm run deploy` på buildapp.se/tidslinje:
de tre länkarna i den driftsatta bunten, 404 med svensk sida, ikontipsen
svenska och Amalthea-texten rättad.
Inte rättat: ingen service worker finns, men `index.html` cachas 600 s av
GitHub Pages och gamla hashade JS-filer tas bort vid deploy, så en besökare
med cachad sida kan få en tom sida i upp till tio minuter efter en deploy
(inte testat, plattformens begränsning). Inget fanns parkerat från pass 5
och 6 utöver tillbakaknappen, som är Patriks beslut.

## 2026-11-24: buggjakt, grenen `hunt/2026-11-24` (worktree `C:\dev\_wt\tidslinje-1124h`)

Klar. Gick användarflödena med Playwright vid 390 och 1440 px mot `vite preview
--mode gh`: första besök, sökning (tomt, 300 tecken, å/ä/ö, decimalkomma, 0,
negativt, `<script>`), alla 77 modaler, tangentbord, tillbakaknapp, offline,
en hel spelomgång och integritetssidan. Två buggar, båda rättade:

- **Sökledtråden visade halva meningar** (`src/search.js`, `matchHint`):
  "t.ex." räknades som meningsslut, så `outsourcing` gav bara svansen av
  MBL-meningen. Gränsen kräver nu versal eller siffra efter skiljetecknet.
  Kontroll i `test_search.js` som föll före rättningen.
- **Spelet tappade tangentbordsfokus** (`Game.jsx`) till `body` efter "Se
  resultatet" och efter "Spela igen". Nu resultatrutan respektive kortets titel.

Verifierat: `npm test` grönt, `npm run build:gh` grönt, ett verdiktskript
(Playwright, hel omgång med bara tangentbord plus ledtråden) föll före och går
igenom efter, lokalt och live på buildapp.se/tidslinje efter `npm run deploy`.
Inga sidfel, ingen vågrät rullning, inga trasiga bilder i någon av 77 modaler.

**Kvar åt Patrik:** tillbakaknappen med öppen modal (och i spelet) lämnar
sajten, se BACKLOG P3. Rör beslutet att inget läge har egen URL.

## 2026-11-24: funktionspass, grenen `feat/2026-11-24` (worktree `C:\dev\_wt\tidslinje-1124f`)

Inga öppna P0 till P2 i backloggen; det som står öppet är bilder (urval och
licens, Patriks) och poddar redan sökta i dag. Letade i stället användarbuggar i
appen mot `vite preview`.

- **Sökningen på förkortningar** (`src/search.js`, `has()`): `LO` gav 43 av 77,
  `AD` 69, eftersom korta ord söktes som delsträng. Nu helt ord för ett eller två
  tecken, ordbörjan för tre, delsträng för fyra och fler och för siffror. Samma
  regel i träffledtråden. Uppmätt i webbläsaren: `lo` 14, `ad` 1, `las` 3, `str`
  21, `strejk` 18. Val taget åt Patrik: gränserna två och tre tecken.
- **Blanksteg i sökfältet** visade räknaren "77 av 77" (`Timeline.jsx`, nu `trim()`).

Verifierat: `npm test` grönt (de nya kontrollerna faller utan rättningen),
`npm run build` grönt, noll konsolmeddelanden. Pushat till `main`, driftsatt
med `npm run deploy` och mätt live på buildapp.se/tidslinje: `lo` 14, `las` 3,
`strejk` 18, blanksteg ingen räknare.

## 2026-11-24: djupgenomgång, grenen `deep/2026-11-24` (worktree `C:\dev\tidslinje-deep-1124`)

Klar. Pushat till `main` och driftsatt med `npm run deploy`.

- **Poddavsnitt** till `1955-sjukforsakring`, `2003-kommunalstrejken` och
  `1995-eu` (detaljer i BACKLOG under Innehåll). Länkarna svarar 200.
- **npm audit 0**: picomatch-advisoryn träffar inte längre, ingen ändring behövdes.
- **Mutationstest**: `slotLabel` och `verdict` flyttade från `Game.jsx` till
  `src/game.js` så att de går att testa utan React, med kontroller i
  `scripts/test_game.js`. Stryker 92,62 % (90,68 %), 138 av 149 dödade; de 11
  kvar är samma ekvivalenta som 2026-11-04. Ingen bugg hittad.
- **UX-granskning** (ux-audit-skriptet med `--interact` mot `vite preview --mode gh`,
  tidslinjen och `integritet.html`): 5 av 6 före, Fitts varnade för loggans länk
  på integritetssidan (31 px). Rättad, 6 av 6 efter. Skärmbildsgranskning vid 390
  och 1440 px av start, sökning, tomläge, modal, facit och slutresultat: alla
  lagar ok (Goal-Gradient: "Kort 1 av 10" och prickar; Peak-End: grön/röd panel
  och slutpoäng; tomläget har "Rensa sökning och filter"). Noll sidfel.
- **Kvar åt Patrik**: bilderna till de tolv spärrade händelserna (urval och
  licensbedömning per bild, och nextAction väntar på hans ja till batchen 2026-09-08).

## 2026-11-04: förbättringsrunda, grenen `claude/forbattringar-2026-11-04`, PR #1

Bara förbättringar, inga nya funktioner. Mergad 2026-11-04.

- **Modalen** (`Modal.jsx`): fokusfälla (Tab och Skift+Tab stannar i dialogen),
  fokus tillbaka till kortet som öppnade den, stängknappen 44x44 px (var 17x20)
  och länkraden 44 px hög.
- **h1** (`App.jsx`): loggan ligger i en `h1`, sidan saknade huvudrubrik.
  Pixelidentiskt före och efter.
- **CSP** (`vite.config.js`, `integritet.html`): `<meta http-equiv>` med
  `script-src 'self'` plus Cloudflares beacon, läggs bara in vid bygge eftersom
  dev-servern kör inline-skript. Provad mot live med utbytt HTML: beacon och
  `/cdn-cgi/rum` fungerar, noll överträdelser. Ändrar Cloudflare var beacon
  hämtas måste policyn följa med.
- **Integritetssidan**: fyra texter under 4,5:1 mörkade till ink/70, loggans
  `aria-label` borttagen (stämde inte med synlig text), sidfotslänkar 44 px.

**Redan gjort sedan tidigare.** Dubbletterna av `imgSrc()` och ikonerna låg
redan i `src/shared.jsx`, och frågan om hårdkodade strängar är redan avgjord i
`CONTEXT.md`. Ingen bild saknas på disk: 59 bildfiler, alla finns, inga
föräldralösa.

**Verifierat.** `npm test` grönt (77 händelser), `npm run build` och
`build:gh` gröna. axe-core 4.14.0 via Playwright, 390 och 1280 px: tidslinje,
modal, spel och integritetssida 0 fel efter (före: `page-has-heading-one` på
tidslinje och spel, kontrast och länknamn på integritetssidan). En hel
spelomgång med dra och släpp under CSP:n, ingen vågrät rullning, noll
konsolfel. **Inte verifierat:** riktig skärmläsare, Safari och Firefox.

## 2026-11-04: mutationstest

Stryker (command runner, `node scripts/test_search.js && node scripts/test_game.js`)
på `src/search.js` och `src/game.js`: 75,42 % före, 90,68 % efter. Viktigast:
sökningen kunde sluta filtrera helt (varje sökning visar allt) utan att något
test föll, och `shuffle` kunde sluta blanda. Nu testat, plus `matchHint` på
konstruerade händelser och facit vid samma år. De 11 kvarvarande är ekvivalenta
(se PR-texten). Bara tester, ingen bugg. Kör om med
`npm i --no-save @stryker-mutator/core && npx stryker run`, rapporten i
`reports/` är ignorerad. Gren `claude/mutation-2026-11-04`, PR #2, mergad 2026-11-04.

## 2026-10-28: spelet fick dra och släpp och tydligare facit

Patrik tyckte spelet var otydligt. Commits `748cc85` och `7d34902`: kortet dras
till sin plats (mus och touch), en släppmarkör och en levande rad i panelen visar
målet, sidan rullar vid kanten. Rätt ger grön panel, fel ger röd panel med
förklaring plus markörerna "Du lade den här" och "Hit hörde den". En agent
granskade i tre rundor vid 1280 px, Pixel 7, iPhone 13 och SE med CDP-touch,
tangentbord och reducerad rörelse. `npm test` och bygget gröna, inga
konsolfel. Inte testat: riktig iPhone med Safari (touch och avstavning).

## 2026-10-17: beroenden uppdaterade, ej pushat eller deployat

Commits `af3fbcb` (minor/patch), `4132c76` (vite 5 till 8, plugin-react 4 till
6), `716925e` (react 19), `3ef0b8d` (tailwindcss 3 till 4). Tailwind migrerat
med `@tailwindcss/upgrade`: temat ligger i `@theme` i `src/index.css`, bygget
går via `@tailwindcss/vite`, så `tailwind.config.js`, `postcss.config.js`,
`postcss` och `autoprefixer` är borta. Knappar behåller `cursor: pointer` som i
v3. Verifierat efter varje steg: `npm test` och `npm run build` gröna (även
`--mode gh` med rätt base), skärmbilder av tidslinje, modal och spel vid 1280
och 390 px jämförda mot före: högst 1/255 i skillnad, noll konsolmeddelanden i
preview och dev. npm audit 11 blev 5, rest i gh-pages, se BACKLOG. Driftsatt
2026-10-28 tillsammans med spelet.

## 2026-10-06: nattbatchen, grenen `batch/2026-10-06`

Fyra backloggpunkter byggda i en egen worktree. Mergat till `main` och
driftsatt med `npm run deploy` 2026-10-07 på Patriks order.

- **Spelet "Lägg kortet rätt"** (önskemålet om ett Hitster-likt spel, `3a8aa24`).
  Knapp i sidhuvudet växlar mellan tidslinje och spel. Tio kort per omgång, ett
  ligger öppet från start. Regler i `src/game.js`, vy i `src/components/Game.jsx`.
- **Markup** (`c847fcc`): `div`, `p` och `h3` inuti kortens `<button>` är nu
  `span` med `block`.
- **Kontrast**: tre textstilar under 4,5:1 mörkade (platshållare, träffräknare,
  sökledtråd).
- **npm audit fix** (`29910d6`): bara lockfilen, 16 blev 11. Resten kräver vite 8
  och tailwindcss 4 och står som egen P3.

**Val tagna åt Patrik.** (1) Hitster-regeln: fel lagt kort läggs åt sidan, det
sorteras inte in. (2) Samma år räknas som rätt åt båda håll. (3) Kortet visar
bara titel och bild, inte den korta texten, eftersom den ofta nämner årtal.
(4) "Den stora strejken 1909" och "Storlockout 1980" spelas inte, titeln
avslöjar året. (5) Platser väljs med knappar ("Mellan 1899 och 1931"), inget
dra och släpp: fungerar med tangentbord och på telefon. (6) Ingen egen URL för
spelet, samma princip som sökläget. (7) `h3` i korten blev `span`: en knapps
innehåll läses ändå upp som ren text, så rubriknivån nådde aldrig skärmläsaren.
(8) Inga major-hopp i byggkedjan i en nattbatch.

**Verifierat 2026-10-06.** `npm test` grönt (sökning, spel, datafil, 69
händelser). `npm run build` grönt. I Chromium mot `vite preview`: en hel
spelomgång vid 390 px (10 kort, slutsumman stämmer med antalet rätt, tidslinjen
sorterad, ingen vågrät rullning, inga knappar under 44 px, noll
konsolmeddelanden, "Spela igen" och "Tillbaka" fungerar). 0 otillåtna element i
69 kort och varje korts och barnelements mått identiska före och efter vid 390
och 1280 px. Kontrast: 29 textstilar, 0 under gränsen.

**Inte gjort i omgång 1.** Kontrast i hover-lägen och på `integritet.html` är
inte mätt. De sex bildlösa från före september står kvar: källorna är redan
genomsökta.

### Omgång 2, samma gren

- **Bild till åtta av de 13 händelserna från september** (`f692752`): 1890
  första maj, 1899 Åkarpslagen, 1902 storstrejken, 1919 ILO, 1928
  kollektivavtalslagen, 1936 förhandlingsrätten, 1938 semesterlagen, 1977
  arbetsmiljölagen. Från Commons och Digitalt museum, varje bild öppnad och
  tittad på, licensen läst på källsidan, valen i `MANUAL`.
- **Åtta nya händelser** (`eb73a26`), kandidaterna som stod i backloggen: 1913
  pensionsförsäkringen, 1945 metallstrejken (med bild), 1955 sjukförsäkringen,
  1973 styrelserepresentation, 1979 jämställdhetslagen, 1995 EU, 2003
  kommunalstrejken, 2009 diskrimineringslagen. Nu 77 händelser, 59 med bild.

**Val tagna åt Patrik, omgång 2.** (1) Bildtexten för 1890 lovar bara
"1890-talet": Commons säger 1890 i beskrivningen men "1890-t slut" i filnamnet.
(2) 1902 fick en tidningsteckning från rösträttsdemonstrationen 20 april, en
månad före strejken, eftersom inget fritt foto från strejkdagarna hittades.
(3) 1936 och 1938 är tidstypiska illustrationer (kontor 1934, cykelsemester på
30-talet), och bildtexten säger det. (4) Jämställdhetslagen står på 1979, året
den utfärdades, som arbetsmiljölagen står på 1977. (5) Metallstrejken beskrivs
som "fem månader" från 5 februari, eftersom källorna ger tre olika slutdatum,
och "omkring 120 000" när källorna säger 120 000 till 126 000. (6) De fakta
backloggen kallade verifierade fanns inte sparade, så varje uppgift är hämtad
på nytt ur källan som länkas i posten; det som inte gick att belägga skrevs
inte. (7) Storlek: metallstrejken och EU `large`, övriga `medium`. (8) De sju
nya utan bild är spärrade i `NO_AUTO_IMAGE`. (9) npm audit-resten (vite 8,
tailwindcss 4) lämnad även i omgång 2.

**Verifierat omgång 2.** `npm test` grönt (77 händelser). `npm run build`
grönt. Chromium mot `vite preview`: alla åtta nya titlar syns, 0 trasiga
bilder, metallstrejkens modal visar bild och bildtext, noll konsolmeddelanden.
Alla 14 nya källänkar svarar 200.

**Inte gjort.** Bild till fem av septemberhändelserna (`1944-tco`,
`1971-saco-konflikten`, `1974-foraldraforsakring`, `1997-industriavtalet`,
`2022-nya-las`: sökta på Commons och Digitalt museum utan fri träff) och till
sju av de åtta nya. Poddavsnitt till de åtta nya är inte sökt. Webbsökningen
var strypt under omgången, så källorna är Wikipedia och riksdagen.se, inte
förbundens egna historiksidor.

## 2026-09-16: granskningsbatchen

Filterchips, sökfält och sidfotens länk 44 px (`fdeef73`), dämpad text mörkare
(`a202cff`, `66f38d0`: gray-500 gav 4,06 mot sidans bakgrund, gray-600 håller).
Tester gröna, byggt, deployat med `npm run deploy`, mätt live: Lighthouse a11y
100, 0 ytor under 44 px.

## Hela backloggen genomarbetad, 2026-09-08

Chunk-läge på Patriks uppdrag: allt i `BACKLOG.md` en punkt i taget, en commit
per punkt, sju commits `e088389` till `2cb21fd`. Fyra researchagenter gjorde
faktakoll, poddsökning, händelseförslag och bildsökning; varje bild är öppnad
och tittad på innan den togs in, varje ny länk HTTP-kontrollerad.

**Städning.** 38 rader med tankstreck i `events.json` omskrivna per mening
(komma, kolon, parentes eller ny mening, aldrig mekaniskt). Även ingressen i
`App.jsx` och kommentarerna i `download-images.py`.

**Funktioner.** Kortet visar varför det matchar sökningen när ordet inte syns i
år, titel eller kort text: den mening i långtexten som innehåller ordet, annars
taggen (`matchHint` i `src/search.js`, testad). SVG-ikoner för podd och video i
`icons.jsx`; emojin var färgglad, olika stor per plattform och följde inte
hover-färgen bredvid det svarta W:et. Bildkredit som `title`-tooltip på
miniatyrerna.

**Innehåll.** `1901-forlossning` blev `1900-barnsbord`: lagen om minderårigas
och kvinnors arbete i industrin utfärdades 17 oktober 1900 (SFS 1900:75) och
var ett förbud för arbetsgivaren att sysselsätta kvinnan fyra veckor efter
barnsbörd, inte en rätt till ledighet. Belagt i Stjernstedt 1904 och motion
1908:4; ikraftträdandet 1901 är troligt men obelagt. 13 nya händelser
(1890 första maj, 1899 Åkarpslagen, 1902 politiska storstrejken, 1919 ILO,
1928 kollektivavtalslagen, 1936 förenings- och förhandlingsrätt, 1938
semesterlagen, 1944 TCO, 1971 Saco-konflikten, 1974 föräldraförsäkringen,
1977 arbetsmiljölagen, 1997 Industriavtalet, 2022 nya LAS), varje sakuppgift
kontrollerad mot källan i posten; obelagda detaljer ströks (Sveriges
ILO-inträde, föräldrapenningens procentsats, riksdagens exakta beslutsdag
2022). 15 poddavsnitt, bara avsnitt om just händelsen. Sakfel rättat:
Saltsjöbadsavtalet innehöll ingen semester, det var 1938 års semesterlag.

**Bilder.** `1963-4veckor` beskuren (ram och arkivnummer borta). Tre bildlösa
fick bild: `1902-saf` (SAF-huset, tidigt 1900-tal), `1962-forskola` (daghem i
Örebro 1968), `1929-arbetsdomstolen` (porten till Ryningska palatset). Åtta
byten: `1890-folkets-hus` (Stockholm 1902 i stället för modernt möte),
`1978-5veckor` (camping 1974 i färg), `1912-abf` (studiecirkel 1922),
`1980-storlockout` (strejkaffisch daterad maj 1980), `1951-3veckor` (Båstad
1950-tal), `1974-las-fml` (Palme 1974, vänd mot kameran), `2015-huvudentreprenad`
(Lysekil 2022, utan reklam), `1906-december` (Herman Lindqvist 1906; von
Sydow-urklippet var från 1890-talet trots filnamnets 1936). Skriptet tar nu
källor utanför Commons (`url` plus egen `by` och `source` i `MANUAL`, licensen
kontrollerad för hand på Digitalt museum) och reproducerbar beskärning
(`crop` som andelar, hämtas i 2400 px).

**Val tagna åt Patrik.** (1) 1900 i stället för 1901, eftersom bara
utfärdandedatumet är belagt. (2) Semesterfelet i Saltsjöbadsposten rättat utan
att fråga, det var ett sakfel i publicerad text. (3) `1976-mbl` lämnad utan
bild: enda fria kandidaten var en andra Palmebild från 1974, bredvid LAS. (4)
SVG-ikoner byggda, bedömningen var att emojin var otillräcklig. (5) Kredit på
miniatyr som tooltip, inte synlig text. (6) De 13 nya händelserna spärrade i
`NO_AUTO_IMAGE` tills någon valt bild för hand.

**Verifierat 2026-09-08.** `npm test` grönt (69 händelser), `npm run build`
grönt, sökledtråd och ikoner kontrollerade i Chromium mot `npm run preview`
med noll konsolmeddelanden, alla 33 nya länkar svarar 200, licens läst på
källsidan för alla elva nya bilder.

## Web Analytics i policyn, 2026-08-27

Cloudflare-zonen `buildapp.se` injicerar nu `beacon.min.js` (Web Analytics,
cookiefri) i all HTML, även `/tidslinje/`. `public/integritet.html` version 1.1
beskriver det: ny punkt under uppgifter, rättslig grund, cookieavsnittet
omskrivet. Deployat med `npm run deploy`. Inställningen ligger i Cloudflare-
dashboarden för buildapp-se, inte i det här repot.

## Sökning och områdesfilter, 2026-08-06

Båda punkterna under **Funktioner** i backloggen är byggda. `CONTEXT.md` sa att
de var "förberedda i datat men inte byggda"; nu är läsvägen byggd och datat är
orört.

- **Matchningen ligger i `src/search.js`**, inte i komponenten. Filen är ren
  JavaScript utan JSX och utan `import.meta.env`, vilket är hela poängen: då kan
  `node scripts/test_search.js` importera den utan testramverk, precis som
  `scripts/test_helpers.py` kontrollerar nedladdningsskriptet. `npm test` kör båda.
- **Diakriter normaliseras bort**, så `adalen` hittar `Skotten i Ådalen`. Den som
  söker snabbt skriver sällan å, ä och ö.
- **Flera sökord smalnar av**, de vidgar inte. `strejk 1909` ska ge storstrejken,
  inte allt om strejker plus allt från 1909.
- **Året är sökbart**, inte bara texten.
- Sökläget lever bara i `useState`. Ingen URL-parameter och ingen `localStorage`,
  så en delad länk visar hela tidslinjen och inte någon annans filtrering.

**Motsägelsen om hårdkodade strängar är löst i dokumentet, inte i koden.** Regeln
"innehåll i JSON, inte i komponenter" gäller händelserna. Rubrik, ingress och
knapptexter hör hemma i komponenterna: sajten har ett språk och ingen
översättning, så ett strängregister vore ett extra led utan mottagare. Det står
nu uttryckligen i `CONTEXT.md` i stället för att lämnas åt läsaren att gissa.

### Verifierat 2026-08-06

- `npm test`: båda kontrollerna gröna, 56 händelser.
- `npm run build`: bygger utan fel.
- Kontrollerat i Chrome mot `npm run preview`, både 1440 px och emulerade 390 px:
  `semester` gav `6 av 56 händelser` och epok 1 försvann helt, `semester` plus
  `Världen` gav tomläget med en fungerande rensknapp, `adalen` gav 2 träffar och
  kortet gick att öppna i modalen som vanligt. `document.scrollWidth` är 390 vid
  390 px, alltså ingen vågrät rullning. Noll konsolmeddelanden efter att
  `name`-attributet lades på sökfältet; utan det klagade Chrome på fältet.

### Bildgranskningen är gjord, och den hittade fyra riktiga fel

Samtliga 26 handplockade bilder är nu öppnade och tittade på, inte bara lästa som
filbeskrivningar. **17 är OK, 4 bör bytas och 5 är tveksamma.** Varje fynd ligger
som en egen punkt i `BACKLOG.md`. De tre värsta är kontrollerade en gång till:

1. **`1963-4veckor` är en oputsad negativskanning.** Tjock svart ram och ett
   handskrivet arkivnummer `1-2886` tvärs över överkanten. Det här är det enda
   fyndet som får sajten att se **trasig** ut snarare än fel, och det är också det
   billigaste att rätta: motivet är rätt, bara ramen ska bort.
2. **`1978-5veckor` föreställer inte en sommarstuga.** Mörk, lågkontrastig bild av
   vad som läses som ett uthus med en svart gapande öppning. Kortets kvadratiska
   beskärning träffar nästan bara skuggan.
3. **`1912-abf` är i praktiken en kyrkogårdsbild.** Gravstenar och ett stenkors
   fyller förgrunden, ABF-huset står bakom. En centrerad 64 px-beskärning landar
   på en gul länga och några träd, alltså inte på ABF.

Den fjärde är `1980-storlockout`, där bildtexten lovar en förstamajdemonstration
utanför SAF men bilden domineras av Grand Hôtel och en tom asfaltsyta.

**Lärdomen är densamma som förra gången någon mätte i stället för att lita på en
bock:** bilderna valdes utifrån vad Commons filsida *skrev*, och en filsida kan
vara helt korrekt om vad bilden föreställer utan att bilden fungerar som
illustration. Ramar, arkivnummer, avstånd till motivet och den kvadratiska
beskärningen syns inte i någon beskrivning.

### Bildtext till de två som saknade den

`1890-folkets-hus` och `1931-adalen` har nu bildtext, skriven efter att ha tittat
på bilderna:

- `1931-adalen` visar ett långt demonstrationståg med fackliga fanor på en grusväg
  genom en dalgång, med åskådare på en plöjd åker. Bildtexten säger just det och
  inget mer; inget datum är påhittat.
- **`1890-folkets-hus` var ett fynd i sig.** Posten handlar om invigningen i
  Kristianstad 1890, men bilden är ett **modernt förstamajmöte i Stockholm**,
  framför Folkets Hus och Dansens Hus. Det är samma sorts fel som redan rensats
  bort en gång, när Svenskt Näringslivs hus från 2012 låg på SAF 1902. Här är den
  behållen men avväpnad: bildtexten säger rakt ut att bilden är senare än huset i
  Kristianstad, och den långa texten handlar faktiskt om rörelsen som växte. Ett
  foto på huset i Kristianstad vore ändå rätt bild, och det står i backloggen.

Båda bildtexterna ligger i `MANUAL` i `scripts/download-images.py`, inte bara i
`events.json`. Skälet är konkret: `main()` hoppar över en händelse vars `.webp`
redan finns, men laddas filen någon gång ner på nytt skrivs `imageCredit` över i
sin helhet med `caption or ""`, och en bildtext som bara stod i JSON vore borta.

### Inte gjort, och varför

- **Årtalet för `1901-forlossning`** är fortfarande okontrollerat, och det beror
  på saknad nätåtkomst i sessionen, inte på projektet. Frågan är inte bara 1900
  mot 1901 utan om "rätt till ledighet" ens är rätt beskrivning: lagen från 1900
  ska enligt uppgift vara formulerad som ett **förbud för arbetsgivaren** att
  sysselsätta en kvinna de första veckorna efter förlossning. Belägg det mot
  riksdagen.se eller SFS innan årtalet ändras, annars rättas fel sak. **Gissa
  inte** på minnet; det här är en publicerad faktapost.
- **Själva bildbytena är inte gjorda.** Granskningen pekar ut vilka som ska bytas,
  men att välja en ersättare kräver Commons och därmed nätåtkomst. Beskärningen av
  `1963-4veckor` kräver bara bildverktyg och är den enda som går att göra utan att
  leta ny bild.

## Läget

Sajten är live och fungerar. Sedan grenen `batch/2026-10-06` mergades och
driftsattes 2026-10-07 ligger 77 händelser live, 59 med bild, alla med
minst en källänk, 33 med poddavsnitt, och varje bild har angiven upphovsman
och licens. Siffrorna gällde 2026-10-06.

Arkitektur och konventioner står i `CONTEXT.md`, arbetslistan i `BACKLOG.md`.

## Recent work

**2026-08-27: integritetspolicy, sajten saknade informationsplikt.**

- Ny `public/integritet.html`, statisk sida i sajtens palett (cream, ink, accent)
  med Fraunces och Archivo och samma inline-logga som appen. Ligger i `public/`
  så Vite kopierar den rakt till `dist/`, ingen React-route behövdes.
- Sidfot med länk tillagd i `src/App.jsx`, appen hade ingen sidfot alls.
- Sajten är den enda av projekten som inte lagrar något alls på besökarens enhet:
  ingen `localStorage`, inga cookies. Policyn säger det rakt ut.
- `npm run build:gh` grönt, `npm test` grönt (56 händelser).


- **Bilder till 20 nya händelser.** Kurerade för hand från Wikimedia Commons,
  eftersom de flesta av dem är lagar och lagartiklar på Wikipedia saknar foton.
  Valen ligger i `MANUAL` i `scripts/download-images.py` med bildtext.
- **Bildkredit på alla bilder.** Nytt fält `imageCredit` med `caption`, `by` och
  `source`. Modalen visar det som `<figcaption>` med länk till Commons filsida.
  Bilderna är nästan alla CC BY eller CC BY-SA och de licenserna kräver att
  upphovsmannen namnges, vilket sajten inte gjorde tidigare.
- **Källänkar till sex händelser** som helt saknade det. Nu har alla 56 en källa.
- **Tre sakfel rättade i texterna:** Timbro grundades av SAF, inte av Svenskt
  Näringsliv som bildades först 2001. Huvudentreprenörsansvaret kom 2015 via
  Byggavtalet, lagen (2018:1472) först 2018. Båda stod fel i `events.json`.
- **Fyra buggar i `scripts/download-images.py`:**
  - `is_probably_icon()` jämförde mot mönster med understreck, men filnamn från
    artikellistan kommer med mellanslag. Halva `SKIP_PATTERNS` var därför död
    kod, och en länskarta hamnade som bild på ABF.
  - `find_image()` returnerade Wikipedias auto-valda sidbild helt ofiltrerad.
    Alla kontroller låg i den andra grenen.
  - Nedladdning via `Special:FilePath` gav 429 genomgående. Wikimedia stryper
    wikifronten hårdare än mediaservern; adressen slås nu upp via API:et.
  - Backoffen var för kort för att rida ut en riktig strypning.
- **`id` `1919-rösträtt` bytt till `1919-rostratt`.** Bildfilen döps efter id:t,
  så det icke-ASCII-id:t gjorde att skriptet aldrig hittade den redan
  nedladdade filen och laddade ner den på nytt varje körning.
- **`imgSrc()` och länkikonerna** utbrutna ur `EventCard.jsx` och `Modal.jsx`
  till `src/shared.jsx` (stod som dubblett i båda).
- **`scripts/test_helpers.py`** tillagt: kontrollerar textparsningen och
  datainvarianterna, bland annat att ingen bild publiceras utan credit.

## Verification

- `python scripts/test_helpers.py`: alla kontroller OK, 56 händelser.
- `npm run build`: bygger utan fel.
- Modalen granskad i webbläsare mot `npm run preview`: bildtext och klickbar
  kreditlänk renderas, noll fel eller varningar i konsolen.
- Kreditens ursprung är belagt, inte gissat: för de 27 gamla bilderna kördes
  samma upplösning om, bilden hämtades på nytt och kodades om med identiska
  inställningar. Bara de som blev byte-identiska med filen på disk fick credit.

## Unresolved details

- **Sex händelser saknar bild** med dokumenterat skäl i `NO_AUTO_IMAGE`:
  `1968-komvux`, `1976-mbl`, `1978-timbro`, `1983-jamlikt`, `1994-2dagar`,
  `2000-medling`. Commons, Digitalt museum, Stockholmskällan och
  Arbetarrörelsens arkiv på Flickr är genomsökta 2026-09-08; det som fanns var
  CC BY-NC eller fel årtionde.
- **Tolv nyare händelser saknar bild** (fem från 2026-09-08, sju från
  2026-10-06) och är spärrade i `NO_AUTO_IMAGE` så att skriptet inte hämtar en
  slumpad sidbild.
- **Inget fritt foto av Folkets hus i Kristianstad** finns; posten visar
  Stockholms Folkets hus 1902 med ärlig bildtext.

## Resume here

Batchen 2026-09-08 är avgjord 2026-12-29 och ligger kvar. Nästa: bild till de sju
händelser som saknar en (`NO_AUTO_IMAGE`), en i taget, samma metod som
2026-09-08: leta på Commons och Digitalt museum, öppna bilden och titta,
kontrollera licensen på källsidan, lägg posten i `MANUAL` (med `url`, `by` och
`source` om den inte ligger på Commons), ta bort id:t ur `NO_AUTO_IMAGE` och
kör `python scripts/download-images.py`.

## Granskning 2026-09-16

Cross-project audit run from elwyn-dash (session 5 in the daily note). Results written to `## Audits` in CONTEXT.md, findings appended to BACKLOG.md under `## Granskning 2026-09-16`. Headers on buildapp.se and the TLS grade are zone-level and are fixed once in Cloudflare, not here.

## Automated audit batch, 2026-10-06

Cross-project run from elwyn-dash with aifabriken `tools/audit-suite.ts` (headers, npm audit, secrets, Actions, markup, axe at one mobile viewport; TLS and Lighthouse not run). Results are the `(automated)` lines under `## Audits` in CONTEXT.md, findings under `## Granskning 2026-10-06` in BACKLOG.md. Markup fail (div and p inside the event-card buttons, 380 hits), axe 0 violations with 79 contrast nodes for manual review, npm audit fail (build chain only). Headers fail is the shared buildapp.se CSP without `script-src` (zone Transform Rule, owned by elwyn-dash `docs/security.md` §Open 11), not something this repository can fix. No application code or deployment changed. `reviewedAt` was left alone: the goal and next action above were not reviewed.
