# Backlog

## Klart

- [x] Projektstruktur, Tailwind-tema, mappstruktur och 56 händelser i `events.json`.
- [x] `Timeline`, `EventCard`, `Modal` och `EpochGroup` byggda.
- [x] Tre epoker definierade och namngivna.
- [x] Wikipedia-länkar, LO Play-videor och podcastavsnittet "Vi bygger landet".
- [x] Bildstöd i kort och modal, med `imgSrc()` som klarar Vite base-URL.
- [x] Nedladdningsskript för bilder skrivet och kört.
- [x] Modal-tillgänglighet: `role="dialog"`, fokus på stängknappen, scroll-lock.
- [x] Fem flaggade länkar granskade 2026-07-21, alla fungerar i riktig webbläsare.
- [x] Bildfilnamn med icke-ASCII-tecken åtgärdade.
- [x] Bild till 20 nya händelser, handplockade från Commons. 47 av 56 har bild.
- [x] Källänk till de sex händelser som saknade det. Alla 56 har nu källa.
- [x] Bildkredit (`imageCredit`) på samtliga publicerade bilder, visas i modalen.
- [x] `imgSrc()` och `ICONS` utbrutna till `src/shared.jsx`.
- [x] `id` `1919-rösträtt` bytt till ASCII, så filnamn och id följs åt igen.
- [x] Sakfel rättade: Timbro grundades av SAF, huvudentreprenörsansvaret kom
      2015 via kollektivavtal och först 2018 via lag.
- [x] Fritextsökning och filtrering mellan Sverige och världen. Matchar år,
      titel, texter och taggar, tål att å, ä och ö skrivs som a och o, och har
      egen kontroll i `scripts/test_search.js`.
- [x] Motsägelsen om hårdkodade strängar utredd och löst i `CONTEXT.md`: regeln
      om innehåll i JSON gäller händelserna, inte gränssnittets egna strängar.
- [x] Samtliga 26 handplockade bilder granskade genom att faktiskt öppna filerna.
      17 är OK, 4 bör bytas och 5 är tveksamma. Fynden ligger som egna punkter
      under `Bilder`.
- [x] Bildtext till `1890-folkets-hus` och `1931-adalen`, skriven efter att någon
      tittat på bilderna. Texterna ligger i `MANUAL` i `download-images.py`, inte
      bara i `events.json`, eftersom `imageCredit` skrivs över helt vid en ny
      nedladdning.

- [x] Modalen håller fokus (fokusfälla) och lämnar tillbaka det till kortet,
      stängknappen och länkarna har 44 px tryckyta (2026-11-04).
- [x] CSP som `<meta>` i bygget och på integritetssidan, med Cloudflares
      beacon tillåten (2026-11-04). Löser OWASP-fyndet "no CSP in repo".
- [x] Integritetssidan granskad med axe 2026-11-04: kontrast, länknamn och
      tryckytor rättade, 0 fel.

## Bilder

- [x] Bild till `1902-saf` (SAF:s hus på Blasieholmen, tidigt 1900-tal),
      `1962-forskola` (daghem i Örebro omkring 1968, Örebro läns museum) och
      `1929-arbetsdomstolen` (porten till Ryningska palatset, AD:s säte).
      Hittade 2026-09-08 på Commons och Digitalt museum, licens kontrollerad på
      källsidan. Skriptet tar nu även bilder utanför Commons (`url` i `MANUAL`).
- [ ] Fem händelser saknar fortfarande bild, skäl i `NO_AUTO_IMAGE`
      (`1976-mbl` fick en 2026-12-23, se Kvotbatch 2026-12-23):
      `1968-komvux` (allt periodmaterial är CC BY-NC-ND), `1978-timbro` (inget foto av Sture
      Eskilsson), `1983-jamlikt`, `1994-2dagar` (inget fritt krisfoto 1992-94),
      `2000-medling` (enda bilden av adressen är SBAB-reklam). Genomsökt:
      Commons, Digitalt museum, Stockholmskällan, Arbetarrörelsens arkiv på
      Flickr.
- [x] `1890-folkets-hus` bytt från det moderna förstamajmötet till Folkets hus
      på Barnhusgatan i Stockholm 1902 (Stadsmuseet, PD). Inget fritt foto av
      huset i Kristianstad finns; Halmstads Folkets hus 1905 (CC0) är det enda
      andra periodfotot och sämre i miniatyr.
- [x] `1963-4veckor` beskuren 2026-09-08: ram och arkivnummer borta, tältet
      centrerat. Beskärningen ligger som `crop` i `MANUAL` i nedladdningsskriptet
      och hämtas i högre upplösning, så en ny körning ger samma bild.
- [x] `1978-5veckor`: campingplatsen vid Gustavsvik 1974 i färg (Örebro
      stadsarkiv, CC BY), beskuren mot tält och bil.
- [x] `1912-abf`: ABF:s studiecirkel i Västerås 1922 (Västmanlands läns museum,
      PD). Rätt motiv och tio år efter bildandet, i stället för det moderna huset.
- [x] `1980-storlockout`: strejkaffisch på grinden till Kvarnsvedens pappersbruk,
      daterad maj 1980 av Dalarnas museum (CC BY). Enda fria konfliktfotot från
      1980 som hittades.
- [x] `1951-3veckor`: Gunnar Lundhs färgbild från stranden i Båstad, mitten av
      1950-talet (Nordiska museet, CC BY 4.0), inbränd kreditrad bortbeskuren.
- [x] `1974-las-fml`: Palme i september 1974 (Nationaal Archief, CC0), beskuren
      så att han står i mitten och vänd mot kameran.
- [x] `2015-huvudentreprenad`: byggnadsarbetare med tryckluftshammare i Lysekil
      2022 (CC BY-SA 4.0), utan reklam i bild.
- [x] `1906-december`: von Sydow-bilden var ett tidningsurklipp från 1890-talet
      trots filnamnets 1936 (källan är Lindorms bok från 1936). Ersatt med LO:s
      ordförande Herman Lindqvist i riksdagsporträtt från just 1906 (CC0).
- [x] Bildkredit på kortens miniatyrer som `title`-tooltip (2026-09-08). Synlig
      text får inte plats vid 64 px, och den fulla krediten med källänk står i
      modalen ett klick bort.

## Innehåll

- [x] `1901-forlossning` rättad till `1900-barnsbord` (2026-09-08). Lagen om
      minderårigas och kvinnors arbete i industrin utfärdades 17 oktober 1900
      (SFS 1900:75) och var ett förbud för arbetsgivaren att sysselsätta kvinnan
      fyra veckor efter barnsbörd, inte en rätt till ledighet. Belagt i
      Stjernstedt 1904 (Gutenberg) och motion 1908:4; ikraftträdandet 1901 är
      troligt men obelagt, därför året då lagen utfärdades.
- [x] 15 poddavsnitt tillagda 2026-09-08 (Historiepodden, Vi bygger landet, P3
      Dokumentär, Vetenskapsradion Historia, Dagens Arbete, Fack You, Förändra).
      Bara avsnitt om just händelsen. Ingen träff hittades för 18 poster, bland
      dem 1846, 1898, 1902-saf, 1912, 2007 (alla tre) och 2019.
- [x] 13 händelser tillagda 2026-09-08, alla faktakontrollerade mot källorna i
      posten: 1890 första maj, 1899 Åkarpslagen, 1902 politiska storstrejken,
      1919 ILO, 1928 kollektivavtalslagen, 1936 förenings- och förhandlingsrätt,
      1938 semesterlagen, 1944 TCO, 1971 Saco-konflikten, 1974
      föräldraförsäkringen, 1977 arbetsmiljölagen, 1997 Industriavtalet, 2022
      nya LAS. Sakfel rättat på vägen: Saltsjöbadsavtalet innehöll ingen
      semester, det var 1938 års semesterlag.
- [x] De åtta kandidaterna skrivna 2026-10-06, varje sakuppgift tagen ur källan
      i posten: 1913 allmän pensionsförsäkring, 1945 metallstrejken (med bild),
      1955 allmän sjukförsäkring, 1973 styrelserepresentation, 1979
      jämställdhetslagen, 1995 EU-medlemskap, 2003 kommunalstrejken, 2009
      diskrimineringslagen. 77 händelser. Metallstrejkens slutdatum skiljer sig
      mellan källorna (juni, 2 juli, 9 juli), därför "fem månader". Driftsatt
      2026-10-07.
- [x] Bild till sju av de åtta händelserna från 2026-10-06 (alla utom
      metallstrejken). Sex fick bild 2026-12-23; `1979-jamstalldhetslagen` är
      sökt utan fri träff och står kvar i `NO_AUTO_IMAGE` med skälet.
- [x] Poddavsnitt till de åtta händelserna från 2026-10-06 (sökt 2026-11-24:
      alla avsnittstitlar i RSS-flödena för Vi bygger landet och Historiepodden,
      plus webbsökning på Sveriges Radio). Tre träffar, beskrivningen läst och
      länken svarar 200: `1955-sjukforsakring` (Vi bygger landet,
      "Sjukförsäkringen: bjälken som brast", om reformen 1955 och vad som hände
      sedan), `2003-kommunalstrejken` (Vi bygger landet, "Kommunalstrejken: när
      välfärdarbetarna tog fajten") och `1995-eu` (SR Radiofynd, "Sverige i EU
      20 år", om folkomröstningen 13 november 1994). Ingen träff för 1913,
      metallstrejken 1945, 1973, 1979 och 2009.
- [x] Bild till åtta av de 13 nya händelserna (2026-10-06), var och en öppnad
      och tittad på, licensen läst på källsidan: `1890-forsta-maj` (Heden i
      Göteborg, 1890-talet), `1899-akarpslagen` (Pehr Pehrsson, riksdagsporträtt
      1903), `1902-storstrejken` (tidningsteckning av rösträttsdemonstrationen
      20 april 1902), `1919-ilo` (konferensens byrå i London, augusti 1919),
      `1928-kollektivavtalslagen` (protestmöte i Kramfors 1928),
      `1936-forhandlingsratt` (kontor i Uppsala 1934), `1938-semesterlagen`
      (cykelsemester, 1930-talet), `1977-arbetsmiljolagen` (varvsarbetare med
      skyddsombud, Finnboda 1972). Driftsatt 2026-10-07.
- [x] (2026-12-23: fyra fick bild, `1971-saco-konflikten` är sökt utan fri
      träff och står kvar med skälet.) Fem av de nya händelserna saknade bild: `1944-tco`, `1971-saco-konflikten`,
      `1974-foraldraforsakring`, `1997-industriavtalet`, `2022-nya-las`. Sökta
      på Commons och Digitalt museum 2026-10-06 utan fri träff. Inte sökt:
      Stockholmskällan, TAM-Arkiv, Arbetarrörelsens arkiv på Flickr.

## Funktioner

- [x] SVG-ikoner för podcast och video i `icons.jsx` (2026-09-08). Emojin var
      otillräcklig: färgglad och olika stor per plattform bredvid den svarta
      W-ikonen, och den följde inte länkens hover-färg.
- [x] Sökträffar visar varför kortet är med: när sökordet inte syns i år, titel
      eller kort text visar kortet den mening ur den långa texten som innehåller
      det, annars taggen (`matchHint` i `src/search.js`, kontrollerad i
      `test_search.js`). Byggt 2026-09-08.
- [x] Sökningen på korta förkortningar (2026-11-24): `LO` gav 43 av 77
      händelser eftersom ordet söktes som delsträng (lockout, lön, blockad),
      `AD` 69. Nu är ett eller två tecken ett helt ord, tre tecken en ordbörjan.
      I webbläsaren mot `vite preview`: `lo` 14, `ad` 1, `eu` 2, `las` 3, `str`
      21, `strejk` 18; träffledtråden för `lo` pekar på meningar med LO. Ett
      sökfält med bara blanksteg visar inte längre räknaren "77 av 77".
      Kontroller i `test_search.js`, som faller utan rättningen.

## Städning

- [x] Tankstrecken i `events.json` (38 rader, 45 tecken) ersatta med komma,
      kolon, parentes eller ny mening, bedömda per mening 2026-09-08. Även
      ingressen i `App.jsx`. Kvar finns bara bindestreck i intervall (1914–1918).

## Granskning 2026-10-06

Fynd från den automatiska sviten (aifabriken `tools/audit-suite.ts`: headers, npm audit, secrets, Actions, markup, axe). Mätvärdena står som `(automated)`-rader under `## Audits` i CONTEXT.md.

- [x] `[P2]` (2026-10-06: `npm audit fix` utan `--force`, bara `package-lock.json`, 16 blev 11) npm audit: 16 advisories (12 high, 4 moderate), alla i byggkedjan, 0 i produktion. `npm audit fix` tar postcss, nanoid, browserslist och source-map-js; resten kräver major-hopp (vite 8, tailwindcss 4) och gh-pages har ingen framåtfix.
- [x] `[P3]` (2026-10-17: vite 8, plugin-react 6, react 19 och tailwindcss 4 införda, 11 blev 5) npm audit, resten: 11 advisories kvar i byggkedjan efter audit fix.
- [x] `[P3]` (löst av sig själv 2026-11-24: `npm audit` 0 sårbarheter med oförändrad lockfil, picomatch fortfarande 4.0.7 och braces 3.0.3; senaste picomatch på npm är 4.0.7, så det är advisoryn som inte längre träffar, ingen kod eller beroende ändrad.) (2026-11-17: nu 9 high, alla picomatch <=4.0.7, ReDoS GHSA-fc5q-39xc-vjpf, via vite och via gh-pages; ingen fixad picomatch finns, `npm audit fix` gör inget. Höj när picomatch 4.0.8 släpps.) npm audit 2026-10-17: 5 high kvar, alla en kedja `gh-pages` > `globby` > `fast-glob` > `micromatch` > `braces` (DoS via nästlade mönster). `braces` har ingen fixad version, enda vägen är nedgradering till gh-pages 6.1.1, som inte gjorts eftersom deployen inte kan provas utan att deploya. 0 i produktion, når inte besökaren.
- [x] `[P3]` (rättad 2026-10-06: `span` med `block` i `EventCard.jsx`, 0 otillåtna element i 69 kort, kortens mått oförändrade vid 390 och 1280 px. Driftsatt 2026-10-07, html-validate inte omkört mot live.) Markup: `<div>` och `<p>` inuti `<button>` i händelsekorten, 380 träffar (html-validate `element-permitted-content`). Byt till `span` eller gör kortet till något annat än en knapp.
- [x] `[P3]` (mätt och rättad 2026-10-06: kontrast uträknad i Chromium för varje textstil i start, sökning, modal, tomläge och spel vid 390 och 1280 px. Tre låg under 4,5:1 och är mörkade: sökfältets platshållare 2,51 (`ink/40` till `/70`), träffräknaren 3,2 (`ink/50` till `/70`), sökledtråden 4,27 (`accent/80` till `accent`). Efter: 29 textstilar, 0 under gränsen. Inte mätt: hover-lägen och `integritet.html`. Driftsatt 2026-10-07.) WCAG: axe hittar 0 fel men kan inte avgöra kontrasten på 79 element. Manuell kontrastkontroll återstår.

## Captured

- [x] [P2] [Wish] (byggt 2026-10-06: knappen "Spela: lägg korten i ordning" i sidhuvudet, tio kort per omgång, regler i `src/game.js`, vy i `src/components/Game.jsx`, kontroll i `scripts/test_game.js`. Driftsatt 2026-10-07.) Bygga en funktion för tidslinjen. lägga till i tidslinjen ett spel som liknar spelet Hittster där man lägger kort för eller efter ett annat kort om det är för eller efter i tidslinjen.

## Granskning 2026-09-16

Fynd från cockpitens granskningskolumner (Lighthouse mobil, W3C, UX-skript, headers, TLS, OWASP). Mätvärdena står under `## Audits` i CONTEXT.md.

- [x] `[P2]` (rättad 2026-09-16: `text-ink/60` till `/70`, `text-gray-400` till `gray-600`; Lighthouse a11y 100 live) Lighthouse: färgkontrast under 4,5:1 någonstans på startsidan (a11y 96). Kör om Lighthouse i DevTools för att se vilka element.
- [x] `[P3]` (rättad 2026-09-16, `min-h-[44px]`, 0 ytor under 44 px live) UX, Fitts: filterchipsen Alla, Sverige, Världen är 34 px och sökfältet 38 px, konventionen är 44 px.

## Granskning 2026-11-24

- [x] `[P3]` (rättad 2026-11-24: `header>a` med `min-height:44px` i `public/integritet.html`; UX-skriptet 6 av 6 efter, mätt live) UX, Fitts: loggans länk överst på integritetssidan var 31 px hög vid 390 px bredd.
- [x] `[P2]` (rättad 2026-11-24, buggjakten: meningsgränsen i `matchHint` kräver nu versal eller siffra efter skiljetecknet; kontroll i `test_search.js` som föll före rättningen, mätt i webbläsaren vid 390 och 1440 px) Sökledtråden visade halva meningar: `outsourcing` gav "driftsinskränkningar, outsourcing eller omorganisationer." på MBL-kortet, eftersom "t.ex." räknades som meningsslut. Joe Hills citat med utropstecken delades på samma sätt.
- [x] `[P2]` (rättad 2026-11-24, buggjakten: fokus till resultatrutan efter sista kortet och till kortets titel efter "Spela igen"; uppmätt med enbart tangentbord genom en hel omgång vid 390 och 1440 px) Spelet tappade tangentbordsfokus till `body` efter "Se resultatet" och efter "Spela igen", så den som spelar med tangentbord fick börja om från sidans topp.
- [x] `[P2]` (rättad 2026-11-24, andra buggjakten: alla 183 externa länkar och bildkällor provade med GET, wikilänkarna dessutom mot Wikipedias API) Tre wikilänkar var fel: ABF (`1912-abf`) och Arbetsdomstolen (`1929-arbetsdomstolen`) landade på förgreningssidor, Allmän visstid (`2007-ava`) gav 404. Nu `(Sverige)`-artiklarna respektive Anställningsform, dit Wikipedia själv hänvisar AVA; alla tre svarar 200. Gutenberg-länken svarade 503 för hela gutenberg.org under passet, inte testat i webbläsare.
- [x] `[P2]` (rättad 2026-11-24, andra buggjakten) Sakfel i `1908-amalthea`: "Tre strejkbrytare dödas och dussintals skadas" stämde inte med den länkade artikeln (en dödad, Walter Close, och 23 skadade). Rättat till "En strejkbrytare dödas och 23 skadas."
- [x] `[P3]` (rättad 2026-11-24, andra buggjakten: `public/404.html`; mätt live efter deploy) En saknad adress under `/tidslinje/` gav GitHubs engelska "Page not found" utan väg tillbaka. Nu en svensk sida med länk till tidslinjen.
- [x] `[P3]` (rättad 2026-11-24, andra buggjakten: `EventCard.jsx` använder `LINK_LABEL`) Kortens länkikoner hade engelska tooltips "wiki", "podcast", "video". Nu "Läs mer", "Podcast", "Video" som i modalen.
- [x] `[P3]` (2026-12-03: löst för tidslinjens ruta, se Godkända förslag 2026-12-03; 2026-12-28: löst för spelet, se Kvotbatch 2026-12-28) Tillbakaknappen med modalen öppen lämnar sajten i stället för att stänga modalen (uppmätt 2026-11-24). Samma sak i spelet. Kräver en historikpost utan URL-ändring; berör beslutet att spel och sökläge inte har egen URL, därför Patriks val.

## Granskning 2026-11-25 (fart, tillgänglighet, metadata)

Mätt live med Playwright vid 390 px (4x CPU, Slow 4G) och 1440 px, axe-core 4.14.0 i båda bredderna på tidslinje, spel, modal, `integritet.html` och 404.

- [x] `[P2]` (rättad 2026-11-25: 128 px miniatyrer i `public/images/thumbs/` via `save_thumb()`, `thumbSrc()` i kort och spel; live första laddning 390 px 782 till 177 KB, 1440 px 1611 till 216 KB, LCP vid 390 px 1520 till 1316 ms, CLS 0 före och efter, skärmbilden identisk utom omsamplingen i miniatyrerna) Korten laddade hela 800 px-bilden, upp till 250 KB (`1889-sap`), för en 64 px-ruta.
- [x] `[P3]` (rättad 2026-11-25: `width`/`height` på miniatyrerna, 0 av 92 bilder utan mått live) Ingen `img` hade width och height. Gav ingen mätbar CLS eftersom CSS satte storleken.
- [x] `[P3]` (rättad 2026-11-25, live) Startsidan saknade `<link rel="canonical">`; `integritet.html` hade en.
- [ ] `[P3]` Hashade filer i `assets/` cachas bara 4 h (`max-age=14400`) och `index.html` 600 s: GitHub Pages sätter det, repot kan inte ändra. En Cloudflare-cacheregel för `/tidslinje/assets/*` är en zoninställning, Patriks beslut.
- [x] `[P3]` (rättad 2026-11-25, scenariojakten: typsnitten i `public/fonts/`, appen laddar bara loggans bokstäver som två förladdade delmängder på 2 KB; CSP `font-src 'self'`. Lokalt 390 px, 4x CPU, Slow 4G, median av fem: loggans typsnitt klart 5234 till 1041 ms, appens FCP oförändrad (JS styr), `integritet.html` FCP 1164 till 704 ms, 3 värdar till 1. Live efter: `integritet.html` FCP 720 ms, loggans typsnitt 1125 ms, inga konsolfel. Loggan pixelidentisk vid 390 px, 2 pixlar vid 1440. Integritetstexten version 1.3: Google Fonts struket som tredjepart.) Google Fonts-CSS:en blockerade renderingen på alla sidor (två extra värdar före första text).

axe: 0 violations på alla fem vyer i båda bredderna, före och efter. Inget manifest: sajten är ingen PWA. 404-sidan saknar description och canonical, avsiktligt (ska inte indexeras).

## Scenariojakt 2026-11-25

Flerstegsscenarier med Playwright mot en lokal server som härmar GitHub Pages (`max-age=600`, gzip), sedan live. Skripten ligger utanför repot (inget testramverk här).

- [x] `[P2]` (rättad 2026-11-25: `EpochGroup.jsx` renderar varje kort en gång och flyttar det mellan kolumnerna med CSS; skriptet föll före i båda riktningarna och går igenom efter, lokalt och live; skärmbilder vid 390, 1024 och 1440 px byte-identiska före och efter; 154 till 77 kortknappar i DOM) Vreds telefonen eller fönstret över 768 px med modalen öppen gick fokus vid stängning till `body`: varje kort fanns i två kopior (mobil och desktop) och fokus lämnades tillbaka till den som just gömts.
- [x] `[P2]` (rättad 2026-11-25: `script-src 'self'` i `public/integritet.html`; live före visade länken "[email protected]" mot `/cdn-cgi/l/email-protection`, live efter `kontakt@buildapp.se` med `mailto:`, 0 konsolfel) Kontaktadressen på integritetssidan syntes aldrig: Cloudflares e-postskydd byter ut den och avkodar med ett skript från samma domän, som sidans CSP blockerade.
- [x] Utan fynd: en vecka i ett svep (sökning, modal, filter, tomläge, tre spelomgångar med "Spela igen", tillbaka och ny sökning: räknare och poäng nollställs, 0 konsolfel); två flikar (inget delat läge, ingen lagring); uppgradering (gammalt bygge laddat, nytt bygge med andra filnamn utlagt, ny flik inom cachefönstret: webbläsaren har både `index.html` och JS cachade och visar den gamla versionen hel, ingen tom sida); vridning mitt i spelet (omgången fortsätter). Inloggning, import och export finns inte i appen.
- [ ] `[P3]` Volym: med 616 händelser (åtta gånger dagens 77, lokalt bygge) tar ett tangenttryck i sökfältet median 186 till 244 ms och upp till 0,9 s vid 390 px och 4x CPU (före rättningen ovan 215 till 306 ms, upp till 1,5 s). Med 77 händelser 33 ms. Inget att göra förrän datan växer; då `useDeferredValue` på sökordet eller färre omrenderade kort.

## Webbläsarpass 2026-11-25 (WebKit och Firefox)

Playwright 1.64.1 (playwright-core i aifabriken) med WebKit 27.2 (Playwright-bygget webkit-2370) i profilen iPhone 13 (390 px, touch, mobil-UA), Firefox 157 (firefox-1555) vid 1440 px och Chromium i båda, live och mot `vite preview --mode gh`. WebKit (Playwright) på Windows är inte en riktig iPhone; iOS är inte testat. Skripten ligger utanför repot.

- [x] `[P2]` (rättad 2026-11-25: `matchHint` delar meningar med `replace` och `\0` i stället för lookbehind; `test_search.js` fäller lookbehind i `src/search.js` och jämför ledtråden mot den gamla delningen för varje mening i alla 77 händelser; föll före rättningen. Bunten live har 0 lookbehind, ledtråden för `outsourcing` identisk i WebKit, Firefox och Chromium live) `src/search.js` hade regexen `(?<=[.!?])`, som Safari först kan tolka från 16.4. Den ligger i huvudbunten, så en äldre iPhone (iOS 15 och 16.0 till 16.3) får ett syntaxfel och en tom sida, inte bara en trasig ledtråd. Vite skriver inte om regexar. Inte reproducerat i en gammal WebKit: Playwright har bara den aktuella. Bunten har inga andra konstruktioner nyare än Safari 15 bland de sökta (`.at(`, `findLast`, `toSorted`, `structuredClone`, `Object.hasOwn`, `replaceAll`).
- [x] Utan skillnad mellan motorerna: första laddning (77 kort, 0 trasiga bilder, typsnitten laddade, ingen vågrät rullning), sökning (`jamstalldhet` 6, `lo` 14, `strejk 1909` 4, `12,5` 0, `Ådalen` 2), filtret Världen 8, modalen (fokus på Stäng, fokusfälla, Escape, klick utanför stänger, sidan bakom rullar inte med mushjul), spelet (dra med mus till plats, tryck på platser en hel omgång, fokus på resultatet), integritetssidans e-postadress och 404-sidan. Appen har inga formulär med tal, inga datum- eller tidsfält, ingen delning eller urklipp, ingen service worker, ingen lagring och använder varken `Intl`, `Date`, `:has`, containerfrågor, `dvh`, `backdrop-filter` eller `subgrid`.
- [x] Skillnader som inte skadar: (1) i WebKit med touch får en knapp inget fokus av ett tryck, så efter stängd modal står fokus på `body` i stället för kortet. Med tangentbord (Enter) kommer fokus tillbaka till kortet i WebKit också. (2) Mot `vite preview` hämtar WebKit loggans typsnitt två gånger och varnar för oanvänd förladdning; live en gång och utan varning. (3) Ett drag med 15 musrörelser utan paus gav ibland fel släppmarkör i WebKit; med 120 ms mellan rörelserna samma plats som Chromium i alla försök, alltså testverktygets takt. Riktig touch-dragning och rullning bakom modalen med finger går inte att köra i Playwrights WebKit och är inte testade.

## Språk- och inställningspass 2026-11-25

Alla synliga strängar lästa (komponenter, `index.html`, `integritet.html`, `404.html`, titlar, beskrivningar, aria-etiketter och alla 77 händelsers titel, korta och långa text och bildtext). Sedan Playwright (playwright-core i aifabriken, Chromium) mot `vite preview --mode gh`: mörkt läge, reducerad rörelse, 200 % text (webbläsarens standardstorlek 32 px via `Page.setFontSizes`) vid 1280 och 390 px och tvingade färger (ljust och mörkt) på tidslinje, sökning, modal, spel, facit, `integritet.html` och 404. Skripten ligger utanför repot.

- [x] `[P3]` (rättad 2026-11-25) Språkfel i händelserna: "ett latviskt bolag" (lettiskt), "Laval-målet" bredvid "Lavalmålet" på två andra ställen, "extra val 1958" (extraval), "ett kraftigt nedbantad kompromissförslag" (nedbantat), "Per-Albin Hansson" i texten men "Per Albin Hansson" i bildtexten. Bildkrediterna "Unknown photographer" och "Photographer Meyerhöffer" var engelska (nedladdningsskriptet översätter redan den första). Integritetssidans ingress hade komma där appen har kolon.
- [x] `[P2]` (rättad 2026-11-25: skriptet 0 fynd efter; en hel spelomgång med tryck vid 200 % och 390 px går igenom lokalt och live efter deploy och föll live före; elementmåtten vid vanlig storlek identiska mot live vid 390 och 1280 px) 200 % text vid 390 px: loggan var 653 px bred och gav vågrät rullning, filterknapparna och "Nästa kort" sköts ut över kanten, kortens titel fick 25 px bredd bredvid miniatyren (en bokstav per rad), spelets kort en stavelse per rad, ord i facitrutan och på integritetssidan (`static.cloudflareinsights.com`, rubriken) gick utanför. Spelpanelen var klistrad och 1288 px hög på en 844 px skärm, så platserna under den gick inte att trycka på. Nu radbryts det, och panelen klistras bara när skärmen är minst 36em hög (följer textstorleken). Följd: en telefon på tvären (390 px hög) får inte längre klistrad panel.
- [x] `[P2]` (rättad 2026-11-25) Tvingade färger: valt och ovalt filter såg likadana ut (bakgrunden tas bort); nu systemfärgen Highlight. I mörkt högkontrastläge var loggans "Arbetarrörelsens" #1A1A1A på svart, kontrast 1,21; nu `CanvasText`, i appen och på integritetssidan. Fokusmarkering syntes på alla tabbstopp.
- [x] `[P3]` (rättad 2026-11-25) Bildkrediten i modalen var 11 px och växte inte med textstorleken; nu 0,6875rem, samma storlek vid normal text.
- [x] Utan fynd: sajten har inget mörkt läge (inga `prefers-color-scheme`-regler) och inget lades till; med mörkt systemläge är den ljus och läsbar. Reducerad rörelse: animationerna står redan bakom `motion-safe:` och spelets rullning är `auto`; kvar är bara 150 ms färgövergångar, ingen rörelse.
- [ ] `[P3]` Tre bildkrediter har Commons hela upphovsfält som länktext: `1919-rostratt` (David Castors engelska licensförklaring), `1932-sap-makten` (en biografi över Jan de Meyere) och `2007-ava` (filnamn och "derivative work"). Kräver att `by` sätts i `MANUAL` i `download-images.py`, annars skrivs det över vid ny nedladdning; licenskrediten är Patriks att godkänna.

## Godkända förslag 2026-12-03

Förslagen Patrik godkände 2026-12-02 (elwyn-dash `docs/proposals.json`), id inom parentes. Driftsatta 2026-12-03 och mätta live på buildapp.se/tidslinje med Playwright (Chromium, 390 och 1440 px, 0 konsolfel) om inget annat står.

- [x] (14f461b57b7222e3, byggt 2026-12-03, `a246698`) JSON-schema för `events.json`: `src/data/events.schema.json` med tillåtna värden för `size`, `epoch`, `country` och `links[].type`, `id` bara a-z, siffror och bindestreck, och `imageCredit` med `by` och `source` när `image` finns. `.vscode/settings.json` pekar VS Code på schemat (datafilen är en lista och kan inte bära `$schema`). `scripts/test_schema.js` i `npm test`: datafilen går igenom, 14 konstruerade fel fälls. Inte provat i VS Code.
- [x] (99ac3b70108db561, byggt 2026-12-03, `1de8391`) Länkkontroll: `scripts/check_links.py` och `npm run check:links`, bara standardbiblioteket, utanför `npm test`. Död (404, 410), spärrad för skript (401, 403, 429) och osäker (5xx, nätfel) hålls isär; felkod bara vid döda. Körd 2026-12-03: 190 adresser (131 länkar, 59 bildkällor), 189 ok, 0 döda, 1 osäker (gutenberg.org 503). Indelningen prövas utan nät i `test_helpers.py`.
- [x] (9cd95b7c168cf9c5, byggt 2026-12-03, `50b17b4`) Direktlänk till en händelse: `#id` i adressen öppnar rutan, rutan har "Kopiera länk", och att öppna en ruta lägger ett steg i historiken. Live: klick ger `#1898-lo`, bakåt stänger rutan och stannar på sajten med fokus på kortet, framåt öppnar igen, Escape tar bort hashen utan extra steg i historiken, direktlänken `#1976-mbl` öppnar rätt ruta med kortet i bild bakom, urklippet får hela adressen, okänd hash visar tidslinjen, sökning ändrar inte adressen. Regler i `src/link.js`, kontroll i `scripts/test_link.js`.
- [x] (dcdf9c4faaf3fbb4, byggt 2026-12-03, `b3344ab`) Spelet: "Läs mer" i facit öppnar händelsens ruta, slutskärmen listar "Korten du missade" (`missed` från `place()`), och en listruta väljer epok före och efter omgången. Live, tre hela omgångar per bredd (Förvaltande, alla, Folkhemmet): alla kort ur vald epok, listan lika lång som antalet fel, poängen stämmer, "Spela igen" behåller epoken, fokus tillbaka på "Läs mer" efter Escape. Kontroller i `scripts/test_game.js` (27, 30 och 18 spelbara kort per epok).
- [x] (7d578e2e460a2d21, byggt 2026-12-03, `9464c8c`) Egen HTML-sida per händelse: `scripts/prerender.js` sist i `build:gh` skriver `dist/h/{id}/index.html` (titel, lång text, bild med kredit, källor, `og:`-taggar, länk till direktlänken) och `dist/sitemap.xml` (78 adresser). Live: alla 77 sidor svarar 200 med rätt rubrik, 0 trasiga bilder, ingen vågrät rullning, länkarna 44 px, "Se händelsen i tidslinjen" öppnar rätt ruta, `sitemap.xml` 200. Mallen prövas i `scripts/test_prerender.js`.
- [x] `[P3]` (löst 2026-12-23: `Sitemap:`-raden ligger i `robots.txt` i repot buildapp-se.github.io, `0bfd65f`, live. Att Google läst kartan är inte kontrollerat.) `https://buildapp.se/tidslinje/sitemap.xml` är inte känd av Google: `buildapp.se/robots.txt` pekar bara på `buildapp.se/sitemap.xml`, som inte listar händelsesidorna. Skicka in den i Search Console eller lägg en `Sitemap:`-rad i robots.txt (repot för buildapp.se). Patriks: kontoinställning respektive annat repo.

## Nattpass 2026-12-08

Inga öppna punkter en agent kan göra ensam (alla kvar är bildval, licens, kontoinställningar eller Patriks beslut), så appen gicks igenom med Playwright (Chromium och WebKit, 390 och 1440 px) mot `vite preview --mode gh`, sedan live.

- [x] `[P2]` (rättad 2026-12-08: länk i sidfoten i `scripts/prerender.js` och på `public/404.html`, kontroll i `test_prerender.js` som föll före) Händelsesidorna `/h/{id}/` och 404-sidan laddar Cloudflares beacon (uppmätt live: en begäran till cloudflareinsights på `h/1898-lo/` och på en saknad adress) men hade ingen länk till integritetspolicyn. Händelsesidorna är de som Google ska indexera, alltså en vanlig väg in.
- [x] `[P3]` (rättad 2026-12-08: `key={open.id}` på `Modal` i `Timeline.jsx`) Byttes händelsen medan rutan var öppen (hashen ändrad i adressfältet) stod det kvar "Länken är kopierad" för den nya händelsen, fast urklippet hade den förra adressen.
- [x] `[P3]` (rättad 2026-12-08: `Modal.jsx` faller tillbaka på händelsens kort när inget hade fokus) Kom besökaren in via en direktlänk och stängde rutan med Escape hamnade fokus på `body`. Uppmätt live: WebKit `body` vid 390 och 1440 px, Chromium ibland kortet men utanför bild. Efter: fokus på kortet och kortet i bild i båda motorerna och bredderna.

## Nattpass 2026-12-08, andra varvet

Fortfarande inga agentpunkter. Appen genomgången med Playwright (Chromium och WebKit, 390 och 1440 px) mot `vite preview --mode gh`: alla 77 rutor öppnade och stängda (stängknappen i bild och med fokus, ingen vågrät rullning, 0 trasiga bilder) och alla 77 händelsesidor utan vågrät rullning eller trasig bild. Två fynd i sökfältet, en commit var; kontrollskriptet ligger utanför repot och föll före i båda motorerna och bredderna.

- [x] `[P2]` (rättad 2026-12-08: `<p role="status">` finns alltid i `Timeline.jsx`, bara texten är villkorad; kortens läge identiskt före och efter) Träffräknaren "14 av 77 händelser" lades in i sidan som en ny status-region med texten redan i sig när man började skriva. Sådana regioner läses ofta inte upp, så det första träffantalet nådde inte skärmläsaren. Inte provat med en riktig skärmläsare, bara att regionen finns före första tangenttrycket.
- [x] `[P3]` (rättad 2026-12-08: `enterKeyHint="search"` och Enter tar bort fokus från fältet) Enter i sökfältet (telefonens "Sök"-tangent) gjorde ingenting, så tangentbordet låg kvar över halva skärmen och träffarna. Nu fälls det ner; sökordet och adressen är oförändrade. Riktig telefon inte provad.

## Nattpass 2026-12-09

Inga agentpunkter. Appen genomgången med Playwright mot `vite preview --mode gh` i Chromium och WebKit vid 360, 390 och 1440 px (tidslinje, sökning, tomläge, alla 77 rutor, en hel spelomgång, alla 77 händelsesidor, `integritet.html`, 404), sedan i Chromium vid 360 px med 200 % text. Skripten ligger utanför repot.

- [x] `[P3]` (rättad 2026-12-09: `min-h-[44px]` i `Timeline.jsx`; skriptet mätte 147x20 px före i båda motorerna och alla tre bredderna, 0 fynd efter) Knappen "Rensa sökning och filter" i tomläget hade 20 px tryckyta.
- [x] `[P2]` (rättad 2026-12-09: `[overflow-wrap:anywhere]` på rutan, epokrubriken och spelets omdöme, `min-w-0` på rutans rubrikspalt; 0 fynd efter. Vid vanlig textstorlek skärmbilderna av tidslinjen och fem rutor byte-identiska mot live i Chromium och WebKit vid 360, 390 och 1440 px) 200 % text vid 360 px: långa sammansatta ord ("Landsorganisationen", "välfärdsstaten") sköt ut texten i 68 av 77 rutor, och i 16 av dem hamnade stängknappen utanför skärmen. Epokrubriken "Folkhemmet och välfärdsstaten" och omdömet på spelets slutskärm gick också utanför. Passet 2026-11-25 mätte bara 390 px. WebKit inte provat vid 200 % (Playwright kan inte ändra textstorleken där).
- [x] `[P3]` (rättad 2026-12-09, natt10: medan stängningens `history.back()` är på väg ställs en ny öppning i kö i `Timeline.jsx` och läggs i historiken först när `popstate` kommit. Kontrollskript som stänger och öppnar i samma uppgift: före 10 av 10 fel i Chromium, WebKit och Firefox (Firefox lämnade dessutom rutan öppen med fel hash efter bakåt), efter 0 av 10; bakåt, framåt, Escape och direktlänk oförändrade i alla tre) WebKit: öppnas ett nytt kort inom några millisekunder efter att en ruta stängts, kommer stängningens `history.back()` fram efter den nya `pushState` och stänger den nya rutan direkt (uppmätt 1 av 77 i en snabb skriptad loop, 0 i Chromium; `popstate` kommer 18 ms efter `back()` i WebKit, 5 ms i Chromium). Ett mänskligt tryck hinner knappast så snabbt, därför inte rättat; rättningen vore att köa öppningen tills `popstate` kommit.
- [x] Utan åtgärd: WebKit (Playwright på Windows) loggar ett CSP-fel ("Refused to apply a stylesheet") när en `<select>` ritas, alltså spelets epokval. Det är motorns egen stil för listrutan; listrutan ser pixelidentisk ut med och utan CSP. Chromium loggar inget.

## Nattpass 2026-12-09, natt10

Den enda agentpunkten (WebKit-loppet ovan) rättad. Sedan headless i flöden tidigare pass inte gått: Firefox vid 360 och 390 px (tidslinje, sökning, tomläge, ruta, hel spelomgång, ruta från slutskärmen) och Slow 3G (Chromes förinställning: 2000 ms fördröjning, 50 KB/s). Skripten ligger utanför repot.

- [x] `[P3]` (rättad 2026-12-09: platshållaren "Laddar tidslinjen …" på krämvit bakgrund i `#root` i `index.html`, som React byter ut, plus `<noscript>`. Live före: 17 av 17 stickprov tomma mellan HTML och app, cirka 4 s; lokalt efter: 0 tomma, 16 med texten, appen lika snabb) På ett långsamt mobilnät var sidan helt vit i cirka fyra sekunder medan 330 KB JavaScript laddades, utan tecken på att något var på väg.
- [x] Utan fynd: Firefox vid 360, 390 och 1440 px har ingen vågrät rullning, inga tryckytor under 44 px utom bildkreditens länk i löptext (undantagen i WCAG 2.5.8) och inga konsolfel; fokus kommer tillbaka efter rutan från spelets slutskärm i alla tre motorerna.

## Nattpass 2026-12-09, natt13 (tomma lägen och fellägen)

Inga agentpunkter. Playwright (Chromium och WebKit, 390 och 1440 px) mot `vite preview --mode gh`: JavaScript som inte laddas, nätet borta efter första laddningen (tidslinjens miniatyrer, rutan, spelet), skräp i adressens hash (`#%E2%80`, `#<script>`, 5 000 tecken, versaler) och 20 000 tecken eller `((([` i sökfältet. Verdiktskriptet ligger utanför repot och föll mot bygget före rättningarna i alla fyra kombinationerna, går igenom efter.

- [x] `[P2]` (rättad 2026-12-09, `684a6b6`: andra raden "Tar det lång tid? Kontrollera anslutningen och ladda om sidan." i platshållaren i `index.html`, synlig efter 8 s via `.load-slow` i `src/index.css`; ett inline-skript stoppas av CSP:n. Saknas även CSS:en syns raden direkt) Kom appens JavaScript aldrig fram (nätet borta, eller en cachad `index.html` som pekar på hashade filer en ny deploy tagit bort) stod "Laddar tidslinjen …" kvar för evigt. Uppmätt: före efter 10 s bara laddningstexten, efter syns uppmaningen, och den syns inte efter 2 s eller i den laddade appen.
- [x] `[P3]` (rättad 2026-12-09, `74162a6`: `hideBroken()` i `src/shared.jsx` på kortens och spelets miniatyrer, rutans figur tas bort med `onError`) Gick nätet under besöket visade korten tomma ramar med trasig-bild-ikon (10 till 15 per motor och bredd vid rullning till slutet), spelet 1 till 2, och rutan en 208 px tom yta med bildens alt-text och en bildtext till en bild som inte syns. Efter: 0 trasiga bilder synliga, rutan börjar med årtal och rubrik; med nät är alla bilder kvar.
- [x] Utan fynd: skräp i hashen visar tidslinjen utan fel, 20 000 tecken och `((([` i sökfältet ger "0 av 77 händelser" utan sidfel och utan vågrät rullning; "Kopiera länk" har redan ett felbesked när urklippet nekas. Appen lagrar inget och hämtar inga data över nätet, så första besök med tom lagring och misslyckade datahämtningar finns inte som lägen.
## Kvotbatch 2026-12-23

- [x] Bild till elva händelser, 70 av 77 har nu bild. Var och en öppnad och tittad på, licensen läst på källsidan eller i museets post i K-samsök: `1913-pensionsforsakring` (fattighuset i Källsäter omkring 1910), `1944-tco` (TCO-möte 1947), `1955-sjukforsakring` (Kalmar läns sjukkassa 1949), `1973-styrelserepresentation` (SJ:s företagsnämnd juni 1973), `1974-foraldraforsakring` (pappa med barnvagn, Örebro 1968), `1976-mbl` (MBL-förhandling i Stråssa gruva oktober 1980), samt personer med en roll i händelsen: `1995-eu` (Ingvar Carlsson), `1997-industriavtalet` (Göran Johnsson), `2003-kommunalstrejken` (Ylva Thörn), `2009-diskrimineringslagen` (Nyamko Sabuni), `2022-nya-las` (Eva Nordmark). Bildtexten säger fotoåret. Alla 70 bilder laddar i rutan vid 393 och 1280 px.
- [x] Sökt utan fri träff för `1971-saco-konflikten` och `1979-jamstalldhetslagen`: K-samsök, Commons, Stockholmskällan (0 träffar) och Arbetarrörelsens arkiv på Flickr (0 träffar på 1971 och strejk). TAM-Arkivs egna sajt har ingen sökbar bilddatabas som hittades; en fråga till arkivet är nästa väg.
- [x] `[P2]` På bred skärm var rutans bild 576x208 px och skar av huvudet på porträtten (Palme på `1974-las-fml` syntes bara från hakan och ner). Nu högst 320 px eller 40 % av skärmhöjden (`Modal.jsx`), samma utsnitt som på telefonen, som är oförändrad (361x208).
- [x] `[P3]` Sajten saknade `apple-touch-icon` (404), så en iPhone fick ingen riktig ikon på hemskärmen. Nu `public/apple-touch-icon.png`, 180x180, ritad ur `favicon.svg`, länkad från appen, integritetssidan och händelsesidorna. Inte provad på en riktig iPhone.
- [x] `download-images.py` hämtade beskurna bilder i 2400 px, vilket nu ger Commons originalfil och 429. Nu 1920 px, en av Wikimedias färdiga bredder.
- [x] `[P2]` `npm run check:links` 2026-12-23: två källänkar var döda (404). `1944-tco` pekar nu på Internet Archives kopia av TAM-Arkivs sida, `1974-foraldraforsakring` på Försäkringskassans historik (Korta analyser 2024:2).

## Kvotbatch 2026-12-23, omgång 2

De fem godkända förslagen i arbetslistan var redan byggda 2026-12-03; commit står nu vid varje id ovan.

- [x] `[P2]` (rättad 2026-12-23, `d79635e`: `width` och `height` på bilden, lästa ur filhuvudet av `sizeAttrs()` i `scripts/prerender.js`, kontroll i `test_prerender.js`) På händelsesidorna `/h/{id}/` hoppade texten ner när bilden laddats. Alla 77 sidor med bilden fördröjd 250 ms: live före 70 sidor med layoutskift över 0,1 eller annat fel vid 393 px (värst 0,53) och 66 vid 1280 px (värst 0,24), lokalt efter 0 sidor och skift 0 i båda. Lighthouse prestanda på `h/1889-sap` 74 live före, 96 lokalt efter. Live efter deploy: 0 sidor med skift i två hela omgångar per bredd (en första omgång vid 1280 px hade ett enstaka laddningsfel på en sida, inte återkommet, orsak inte fångad), `h/1898-lo` 82 till 100.
- [x] Beroenden: vite 8.4.5 och plugin-react 6.4.0, `npm audit` 0.
- [x] `npm run check:links`: 201 adresser, 201 ok.
- [ ] `[P3]` internet.nl ger buildapp.se 73 %: DNSSEC saknas, HSTS är 180 dagar (de kräver ett år), äldre chiffer tillåts och CAA saknas. Allt är zoninställningar i Cloudflare för hela buildapp.se, inget i repot. Patriks.
- [x] `[P3]` Git-historiken i det publika repot har Patriks privata e-postadress som författare på 65 commits (de 105 nyare har GitHubs noreply-adress). Bara en omskriven historik tar bort den. Patriks. **Avslutad 2026-12-28 enligt Claudes rekommendation, Patrik kan ändra:** historiken skrivs inte om, eftersom det inte går att ångra och adressen redan kan vara kopierad.

## Kvotbatch 2026-12-23, omgång 3 (hela projektet läst)

All källkod, alla skript, tester och statiska sidor samt alla 77 händelsers texter lästa. Bilderna, typsnitten och `package-lock.json` är inte granskade. Mätt med Playwright mot `vite preview --mode gh`; skripten ligger utanför repot.

- [x] `[P2]` (rättad, `ed13ff0`: `showLoosePanel()` i `Game.jsx`) Spelet på låga skärmar: under 36em höjd är panelen inte klistrad, och efter ett tryck längre ner i tidslinjen låg svaret, "Nästa kort" och nästa kort ovanför skärmen. En omgång på 10 kort vid 375x553 px (ungefär en iPhone SE i Safari): svaret utanför bild 4 gånger före, 0 efter. Vid 844x390 px 10 före, 0 efter. Oförändrat 0 vid 393x852 och 1280x720. Efter mätt även i WebKit. Riktig iPhone inte provad.
- [x] `[P3]` (rättad, `458a5ba`: `key` på `HandCard`) Hade spelets första kort en bild som inte gick att ladda förblev nästa korts bild dold efter ett epokbyte, fast den laddats: 7 av 7 före, 0 av 10 efter.
- [x] `[P3]` (rättad, `b48a920`: `onKeyDown` på "Nästa kort") Hölls Enter nere på en plats i spelet upprepades tangenten på "Nästa kort", och svaret visades aldrig.
- [x] `[P2]` (rättad, `cd4ed61`: `termsOf()` i `src/search.js`, kontroll i `test_search.js` som föll före) Skiljetecken i sökningen räknades som en del av ordet: `LO, SAF`, `"strejk"` och `storstrejken 1909!` gav 0 träffar, nu 4, 18 och 3. Bara skiljetecken ger fortfarande 0.
- [x] `[P2]` (rättad, `46436b3`, kontroll i `test_helpers.py` som föll före) Avbröts `download-images.py` mitt i en körning låg bildfiler kvar utan kredit, och nästa körning skrev in dem i `events.json` utan upphovsman. `npm test` hade fällt det, men krediten var borta. Nu hämtas bilden om med kredit, och en spärrad händelse får ingen bild ur en kvarlämnad fil.
- [x] `[P2]` (rättad, `c1a9996`, kontrollerat mot händelsens länkade artikel eller riksdagens dokument) Fem sakfel: löntagarfonderna avvecklades inte 1990 utan efter valet 1991 (prop. 1991/92:36); attentatet mot Norrskensflamman var inte länge ouppklarat, gärningsmännen häktades i april 1940 och sju dömdes; Folkpartiet "sprack" inte av ATP, Ture Königson lade ner sin röst 1959; LAS krävde 1974 saklig grund, "sakliga skäl" kom 2022; Amaltheamannen heter Anton Nilson, med ett s.
- [x] `[P2]` (rättad, `3997ded`, provat i kastbara repon med `npm` utbytt mot en utskrift) `Uppdatera mera.ps1` fortsatte efter en misslyckad `git pull` och driftsatte då äldre kod över den nyare. Nu stannar skriptet när pull eller push misslyckas.
- [x] (löst 2026-12-23, omgång 4 nedan) `[P3]` Obekräftat, källa saknas: `1962-forskola` säger att begreppet förskola lanserades 1962, men den länkade artikeln talar om 1970-talet. `1977-arbetsmiljolagen` säger att lagen gav skyddsombudet rätten att stoppa arbete, som kan ha funnits sedan 1974, och nämner Arbetsmiljöverket om en tid före myndigheten. `1971-arbetstid`: 40 timmar kan ha gällt fullt ut först 1973.
- [ ] `[P3]` Sista epoken heter "1985–2026" i `src/epochs.js` och CONTEXT. Vid årsskiftet ser den avslutad ut. Patriks val: 2027, eller "1985 till i dag".

## Kvotbatch 2026-12-23, omgång 4 (använd som en besökare)

Playwright mot `vite preview --mode gh`: tidslinje, sökning, ruta och hela spelomgångar med mus, dubbelklick, touch och enbart tangentbord vid 393 och 1280 px, 375x553, telefon på tvären och 640x360 (samma yta som 1280 px med 200 % zoom), omladdning med öppen ruta. Skripten ligger utanför repot. Nytt i `npm test`: `scripts/test_components.js`, som läser JSX via Vite utan nytt paket.

- [x] `[P2]` (rättad, `69563fe`: `Modal.jsx`) Dubbelklick på ett kort öppnade rutan och stängde den direkt: 10 av 20 kort vid 1280 px, 1 av 20 vid 393, i Chromium och WebKit. Att markera text i rutan och släppa musen utanför stängde den också. Efter: 0 av 20 och rutan står kvar med markeringen, i Chromium, WebKit och Firefox.
- [x] `[P3]` (rättad, `a0dba1e`) Med synlig rullningslist hoppade sidan 7,5 px i sidled när rutan öppnades. Efter 0. Tidigare pass såg det inte: Playwright döljer rullningslisten om man inte ber om den.
- [x] `[P2]` (rättad, `62e4407`: `EventCard.jsx`) Ordet som gav en sökträff låg på en bortkapad rad i 23 av 174 träffar vid 393 px och 9 av 174 vid 1280 px (20 sökord), så kortet såg ut att inte höra till sökningen. Efter 0. Utan sökord är korten oförändrade.
- [x] `[P2]` (rättad, `29290ff`: `Game.jsx`) Dubbelklick på "Nästa kort" lade nästa kort på en slumpvis plats när platsen hamnade under pekaren: 4 av 32 vid 375x553, 0 vid större skärmar. Efter 0 av 36. Samma sak på "Se resultatet": andra klicket öppnade ett missat korts ruta i 10 av 12 omgångar vid 375x553, efter 0 av 12 (egen commit, inget test i `npm test` eftersom slutskärmen kräver en spelad omgång).
- [x] `[P3]` (rättad, `dd4f09f`) Nuddade ett andra finger kortet medan man drog och lyftes, släpptes kortet där det råkade vara. Nu räknas bara första fingret. Riktig telefon inte provad.
- [x] `[P2]` (tester, `35186b3`) `Timeline.jsx` historik (öppna, stäng, kö medan bakåtsteget är på väg, direktlänk) hade inget test. Varje kontroll sedd falla med koden trasig. Själva `popstate`-lyssnaren körs inte i testet.
- [x] `[P2]` (rättad, `3a60edf`) De tre obekräftade uppgifterna, nu med källa i posten. `1971-arbetstid`: 41 timmar 15 minuter 1971 och 1972, 40 timmar från 1973 (prop. 1970:5). `1977-arbetsmiljolagen`: rätten att stoppa arbete kom 1974 (prop. 1973:130, 40 b §), och beslutet låg hos Yrkesinspektionen. `1962-forskola`: namnet förskola föreslogs 1972 (SOU 1972:26), platserna gick från 20 000 till 60 000 under 1960-talet (regeringens "Förskolan i politiken"); rubriken är nu "Barnomsorgen börjar byggas ut".
- [ ] `[P3]` Posten `1962-forskola` står på 1962, men källan daterar bara utbyggnaden till 1960-talet. Id:t är också direktlänken. Patriks val av årtal.

## Kvotbatch 2026-12-23, omgång 5 (granskning av dagens ändringar)

Alla 26 commits från dagen lästa som diff mot `e3b58fe`, och det bygget kört bredvid dagens i Playwright. `package-lock.json` är inte läst rad för rad, bara byggd och provad.

- [x] `[P3]` (rättad, `1720072`, kontroll i `test_components.js` som föll före) `dd4f09f` räknade bara skärmens första finger, så med en tumme vilande på skärmen gick kortet i spelet inte att dra med ett annat finger. Det gick före i dag. Nu äger fingret som tog kortet det tills det lyfts. Emulerad touch i Chromium: ingen placering före, placering efter. Riktig telefon inte provad.
- [x] `[P3]` (rättad, `ced2a9c`) `47ef3e9` gjorde rutans bild lägre än förut på låga breda skärmar: 208 till 156 px vid 844x390 och 144 px vid 640x360. Nu aldrig under 208. 1280x720 har kvar 288 px.
- [x] `[P3]` (rättad, `b39bf1e`, kontroll i `test_components.js`) Fanns redan före i dag: andra klicket i ett dubbelklick på en plats kunde träffa "Nästa kort" eller "Läs mer", så svaret hoppades över eller en ruta öppnades. 3 av 235 dubbelklick före, 0 av 233 efter (393 och 1280 px). Spärren från `cbc61f6` ligger nu på hela panelen i stället för bara resultatet.
- [x] Granskat utan fel: sökningens skiljetecken, sökträffens hela text, rutans dubbelklick och rullningslist, panelen på låga skärmar, Enter som hålls nere, bildskriptets kredit, händelsesidornas bildmått, `Uppdatera mera.ps1` (läst, inte körd), de elva bilderna och de ändrade sakuppgifterna för 1940, 1962, 1971 och 1977 mot källan. Ändringarna i 1908, 1959, 1974 och löntagarfonderna är lästa men inte slagna upp på nytt.

## Kvotbatch 2026-12-23, omgång 6 (fel mitt i och lång körning)

Vad som skrivs, och vilken kopia som gäller: `events.json` (för hand och av `download-images.py`, git är facit först efter commit), bildfiler och miniatyrer (skriptet), `gh-pages` (`npm run deploy`, senaste vinner). Besökaren skriver inget som sparas: sökord och spelomgång finns bara i minnet. Felen är framkallade mot den riktiga koden med utbytt nät, i kastbara kopior eller i Playwright mot `vite preview --mode gh`.

- [x] `[P2]` (rättad, `ed55b09`, kontroller i `test_helpers.py` som föll före) `download-images.py` läste `events.json` vid start och skrev hela filen sist, flera minuter senare: en rättelse gjord för hand under tiden försvann, och en avbruten körning tappade krediten på alla färdiga bilder. Nu läses filen om och bara den händelsens fält skrivs, efter varje bild. Skriptet bytte också ut en handvald extern bild mot en egen, kraschade på en felsida med status 200 och publicerade "Okänd upphovsman" utan licens på ett halvt svar. Alla filer skrivs bredvid och byter namn, så en halv miniatyr kan inte bli kvar som färdig. Skriptet är inte kört mot det riktiga nätet efter ändringen.
- [x] `[P2]` (rättad, `ce0467b`) `npm run deploy` från en kopia som låg efter lade ut gammal kod över den nya utan att säga något. Huvudkopian låg 30 commits efter i dag. En händelse med felstavad epok gick också att lägga ut: bygget lyckades och 76 av 77 kort syntes. Nu stannar deployen vid nyare `origin/main` och vid fallande `npm test`. Provat: aktuell kopia går igenom, gammal kopia och otillgängligt GitHub stannar. En kopia som inte är uppdaterad saknar spärren tills den gjort `git pull`.
- [x] `[P2]` (rättad, `2569497`, kontroll i `test_components.js` som föll före) Gick nätet en stund under besöket förblev miniatyrerna borta när det kom tillbaka: 43 till 53 av 57 dolda, efter 0, i Chromium, WebKit och Firefox. Gäller när enheten själv märker att nätet är tillbaka; ett enstaka serverfel kräver fortfarande omladdning.
- [x] `[P3]` (rättad, `2569497`, kontroll i `test_components.js` som föll före) Lades kortet med tangentbordet medan musknappen var nere följde nästa kort musen utan att någon höll i det. Före i Chromium, efter inte i någon av motorerna.
- [x] `[P3]` (rättad, `2569497`, inget test i `npm test`) På en översatt sida (härmad: textnoder utbytta mot `<font>` som Google Översätt gör) stod förra epokens årtal kvar på platserna efter ett epokbyte: kortet 2009, platsen "Före 1919". Riktig översättning inte provad.
- [x] Utan fynd: 200 spelomgångar och 600 öppnade rutor i samma flik gav oförändrat antal element (1847), lyssnare (342) och historiksteg, och minnet stod still (3,16 till 3,19 MB mellan halva och hela). Poäng plus missade blev 10 varje gång. Appen har ingen klocka, inloggning, lagring eller egna nätanrop, så midnatt, 409, 429, utgången inloggning och två enheter finns inte som lägen för besökaren.
- [x] `[P3]` (byggt 2026-12-28 som förval, se Kvotbatch 2026-12-28; Patrik kan ändra) "Tillbaka till tidslinjen" mitt i en spelomgång kastar omgången utan att fråga (uppmätt: kort 4 av 10 blev kort 1 av 10), och sökordet försvinner när spelet öppnas. Ska båda finnas kvar när man kommer tillbaka? Då behövs också en knapp för att börja om mitt i. Patriks val.

## Kvotbatch 2026-12-28

Mätt med Playwright (Chromium och WebKit, 393 och 1280 px, mus och tangentbord), samma skript mot live före och mot `vite preview --mode gh` efter. Riktig telefon inte provad. Skriptet ligger utanför repot.

- [x] `[P2]` Spelomgången och sökningen finns kvar (`src/keep.js`). Live före, i båda motorerna och bredderna: kort 4 av 10 blev kort 1 efter ett besök i tidslinjen, sökord och område försvann, omladdning stängde spelet och bakåtknappen lämnade sajten. Efter: samma kort, poäng och tidslinje efter knappen, bakåt, framåt och omladdning, även mitt i svaret och på resultatet; bakåt stänger spelet och ger samma plats i tidslinjen. Bakåt med "Läs mer" öppen i spelet stänger rutan först. Ny knapp "Börja om" mitt i omgången, som frågar först, och spelknappen heter "Tillbaka till spelet" när det finns en omgång. Kontroller i `test_components.js`. **Förval, inte Patriks beslut:** han är tillfrågad men har inte svarat.
- [x] `[P3]` Integritetstexten version 1.4: sökord, område och spelomgång ligger kvar i webbläsarfliken. Sajten använder fortfarande varken cookies eller `localStorage`. Patrik bör läsa stycket "Cookies och lagring på din enhet".

## Födelseår 2026-12-29

Byggt efter en jämförelse med andra tidslinjer och historiespel. Playwright mot `vite preview --mode gh`: Chromium vid 393 och 1280 px, WebKit (Playwright) vid 393 och Firefox vid 1280. Skriptet ligger utanför repot. Riktig telefon och riktig skärmläsare inte provade.

- [x] `[P2]` Fältet "Vilket år är du född?" under sökningen (`src/born.js`, `src/components/Born.jsx`): en panel visar sex rättigheter och hur långt före eller efter födelseåret de kom, tidslinjen får märket "1975: här föds du" och korten därefter "1976, året du fyllde 1". Mätt: 1975 ger 26 av 77, 1950 40, 1965 34, 1985 17, 1998 11, 2022 1, alltid ett märke; 1983 och 1984 hamnar rätt vid epokgränsen; 1899, 2025 och "abcd" ger "Skriv ett år mellan 1920 och 2022."; året finns kvar efter ruta, spel, bakåt, framåt och omladdning men inte i en ny flik, och ingen lagring används; utan år är korten som förut. axe 0 fel med tomt fält, felmeddelande och öppen panel, hela flödet går med tangentbord, ingen vågrät rullning vid 200 % text och 390 px, märket och panelen syns i tvingade färger. Kontroller i `scripts/test_born.js` och `scripts/test_components.js`; tre av dem sedda falla med koden trasig.
- [x] `[P2]` (granskning samma dag, kontroll i `test_components.js` som föll före) Skrev man "75" eller "197" och tryckte Enter eller lämnade fältet hände ingenting, inte ens ett felmeddelande. Nu kommer "Skriv ett år mellan 1920 och 2022." när fältet lämnas, men inte medan man skriver. Chromium och WebKit vid 393 och 1280 px, även efter omladdning.
- [ ] `[P2]` `needs-triage` Märket "här föds du" ligger långt ner och inget på första skärmen säger att det finns: för 1975 ungefär 10 500 px ner vid 393 px bredd (tolv skärmar) och 10 200 px vid 1280. Förslag: en knapp i panelen, "Visa i tidslinjen", som rullar dit.
- [x] `[P3]` Integritetstexten version 1.5: födelseåret nämns bland det som ligger kvar i fliken. Patrik bör läsa stycket "Cookies och lagring på din enhet".
- [ ] `[P3]` `needs-triage` Spelet: visa händelsens korta text direkt i svaret, i stället för bara bakom "Läs mer". Billigt, men bara den som spelar märker det.
- [ ] `[P3]` `needs-triage` Spelet: säg vid fel hur många år ifrån kortet hamnade.
- [x] `[P3]` Större bilder på de viktigaste korten: byggt 2026-12-29, se "Stora bilder 2026-12-29".
- [ ] `[P3]` `needs-triage` En knapp som öppnar en slumpad händelse. Snabbt byggt, troligen snart bortglömt.

## Rita kurvan 2026-12-29

Byggt efter en jämförelse med Flourish, They Draw It, Wikitrivia, Tiki-Toki och Marxists.org. Playwright mot `vite preview --mode gh`: Chromium och WebKit (Playwright) vid 393 och 1280 px. Skripten ligger utanför repot. Emulerad touch är inte en riktig telefon, och riktig skärmläsare är inte provad.

- [x] `[P2]` Knappen "Rita: hur många var med i facket?" bredvid spelet i sidhuvudet öppnar "Rita kurvan" (`src/curve.js`, `src/components/Curve.jsx`). Facit ritar den riktiga kurvan över gissningen och visar snittfelet, året längst ifrån, tre händelser som öppnar rutan och födelseåret om det är ifyllt. Mätt i båda motorerna och bredderna: svep åt båda hållen, omladdning före och efter facit, ruta och bakåt, hela flödet med tangentbord, spel, sökning och direktlänk som förut, 0 konsolfel från sajten, ingen vågrät rullning, axe 0 fel före och efter facit (Chromium). I Chromium dessutom: andra finger, avbruten touch, vriden skärm mitt i draget, 375x553 och 844x390, 200 % text, tvingade färger, reducerad rörelse, trasigt sparat läge och dubbelklick. Kontroller i `scripts/test_curve.js` och `scripts/test_components.js`.
- [x] Siffrorna lästa mot tabellens sidor i rapporten (som bild, inte PDF-text) och 1990, 1993, 2000, 2010, 2020 och 2024 mot presentationen 2026. "Högst 1993" gäller kurvans urval: en annan kolumn i tabellen har 86 % för 1986, därför står det "I kurvan är det högst".
- [x] `[P3]` Integritetstexten version 1.6: en ritad kurva nämns bland det som ligger kvar i fliken. Patrik bör läsa stycket "Cookies och lagring på din enhet".
- [x] `[P2]` (granskning samma dag, kontroll i `test_components.js` som föll före) Reglagen står på 50 från början, men ett tryck just där räknades inte: det stod kvar "inte ritat", så den som ville gissa 50 % måste dra bort och tillbaka. Nu räknas trycket, Chromium och WebKit vid 393 och 1280 px, mus och emulerad touch.
- [x] `[P3]` (granskning samma dag, sett på skärmbild, inget test) Siffrorna 1 till 3 i facit står bredvid kurvan, och 2 hamnade ofta mitt på besökarens egen linje. Nu går ett streck från varje siffra till sin punkt på den riktiga kurvan.
- [ ] `[P3]` `needs-triage` Strejkdagar per år som diagram, med topparna 1909, 1945 och 1980. Kräver en kontrollerad serie före 1965: bara Medlingsinstitutets tabell från 1965 är hittad.

Tre andra förslag ur jämförelsen står redan under "Födelseår 2026-12-29" som `needs-triage`: knappen "Visa i tidslinjen", den korta texten i spelets svar och antal år fel. Gemensamt spel, daglig omgång och liv har Patrik svarat nej på.

## Arbetsåret 2026-12-29

Byggt efter en jämförelse med Our World in Data, 4dayweek.io, University of Washingtons kartor, TimelineJS3, Wikitrivia och Marxists.org. Playwright mot `vite preview --mode gh`: Chromium och WebKit (Playwright) vid 393x852 och 1280x720. Skripten ligger utanför repot. Riktig telefon, projektor och skärmläsare inte provade.

- [x] `[P2]` Knappen "Jämför: ditt arbetsår och 1915 års" öppnar "Arbetsåret" (`src/worktime.js`, `src/components/Worktime.jsx`). Mätt i båda motorerna och bredderna: nio steg med "Nästa" och med piltangenter utan att reglaget flyttar sig, 38,25 timmar och 30 dagar ger 1 760, 72 timmar höjer skalan till 80, fel visas först när fältet lämnas, ruta och bakåt med fokus tillbaka, omladdning håller vyn öppen, dubbelklick ger ett historiksteg, rubrik, diagram och reglage syns utan rullning, sökfältet ligger kvar på första skärmen (slutar 364 av 852 px). Spel, kurva, födelseår, sökning och direktlänk som förut. axe 0 fel i fyra lägen (Chromium). I Chromium dessutom: 200 % text vid 390 px, tvingade färger, reducerad rörelse, 375x553 och 844x390, ingen vågrät rullning. Kontroller i `scripts/test_worktime.js` och `scripts/test_components.js`.
- [x] Varje steg läst i SOU 2001:91 (tabellen i kapitel 2 och avsnitt 2.1) och 25 dagar i semesterlagen 4 §, 2026-12-29.
- [x] `[P2]` (granskning samma dag, kontroll i `test_components.js` som föll före) Stod det ett ogiltigt tal i "Timmar i veckan" eller "Semesterdagar" och man klickade på något längre ner, till exempel "Om siffrorna", hände ingenting: felmeddelandet dök upp och flyttade sidan 40 px mitt i klicket. Nu är platsen reserverad. Flytt 40 px före, 0 efter, och klicket går fram, i Chromium och WebKit vid 320, 393 och 1280 px.
- [x] `[P3]` (granskning samma dag, kontroll i `test_worktime.js` som föll före) Vid mycket få timmar stod det "1868 av dina arbetsveckor", nu "1 868".
- [x] `[P2]` (Patriks önskemål 2026-12-31) Vyn var nästan helsvart, 52 svarta staplar, och det egna året stod sist. Nu fylls det egna året i först, och två liggande staplar jämför "Du" med "Arbetaren" det valda året. Årsknappar i stället för reglage. Mätt i Chromium och WebKit vid 320, 393 och 1280 px: alla nio åren, 80 timmar utan semester, ogiltigt tal, omladdning, ingen vågrät rullning. Tvingade färger sedda i Chromium. Riktig telefon och skärmläsare inte provade.
- [ ] `[P3]` `needs-triage` De egna talen och steget börjar om efter ett besök i tidslinjen och efter omladdning, till skillnad från spelet, kurvan och sökningen. Medvetet val av byggaren: ska de sparas behöver integritetstexten en ny version.
- [ ] `[P2]` `needs-triage` Visa en händelse i taget i helskärm, för projektor. Ligger nära bläddringen mellan händelser som Patrik sagt nej till, så fråga honom först.
- [ ] `[P3]` `needs-triage` Karta över var strejker och bildanden skedde. Kräver en belagd plats per händelse, och många lagar har ingen.

Tre andra förslag ur jämförelsen står redan som `needs-triage`: "Visa i tidslinjen" och kort text eller antal år fel i spelets svar (Födelseår 2026-12-29) samt strejkdagar per år (Rita kurvan 2026-12-29).

## Stora bilder 2026-12-29

Byggt efter en jämförelse med Tiki-Toki, TimelineJS, Marxists.org, National Iron & Steel Heritage Museum och Wikitrivia. Playwright mot `vite preview --mode gh`: Chromium och WebKit (Playwright) vid 393x852 och 1280x800. Skripten ligger utanför repot. Riktig telefon och skärmläsare inte provade.

- [x] `[P2]` De 35 händelserna med `size: large` och bild visar den stort direkt i tidslinjen, med synlig bildtext och kredit. Mätt i båda motorerna och bredderna: 35 stora kort, 0 trasiga bilder, ingen vågrät rullning, 0 konsolfel; öppna, stäng, bakåt, Escape, dubbelklick och vriden skärm med fokus tillbaka på kortet; sökning på `strejk`, `lagen` och `1909` ger samma kort, text och mått som före ändringen; områdesfiltret behåller de stora bilderna; "här föds du" syns ovanför ett stort kort; en bild som inte laddas lämnar ingen tom halva och kommer tillbaka med nätet; direktlänk till `1931-adalen` står mitt i bild utan layoutskift. I Chromium dessutom axe 0 fel, 200 % text och tvingade färger. Alla 35 korten sedda i båda bredderna. Kontroller i `scripts/test_components.js` och `scripts/test_helpers.py`, sedda falla med koden trasig.
- [x] Priset, samma bygge före och efter: sidan 15 101 till 24 047 px vid 393 px bredd och 14 764 till 18 517 px vid 1280. Första laddning vid 390 px (4x CPU, Slow 4G, median av fem) 139 till 205 KB, LCP 1368 till 1460 ms (text), CLS 0; vid 1440 px 175 till 379 KB, LCP 104 till 140 ms, CLS 0. De 35 filerna är 1,28 MB och laddas först när man rullar dit.
- [x] Skilt från förslaget: bildtexten får tre rader i stället för två, eftersom två kapade fotografens namn på flera kort vid 393 px, och gruppfotot på `1995-eu` visas helt, eftersom beskärningen skar av personen längst ut och bildtexten räknar från kanten. Fortfarande kapade: `1919-rostratt` (båda bredderna), `1932-sap-makten` och `1995-eu` (393 px). Hela krediten står i rutan.
- [ ] `[P3]` `needs-triage` Smakfråga till Patrik: är de stora bilderna värda en 59 % längre sida på mobil, och är det rätt 35 händelser? Att ändra `size` på en händelse flyttar den, men `large` kräver en fil i `public/images/cards/`.

- [x] `[P2]` (granskning samma dag, kontroll i `test_components.js` som föll före) Omladdning mitt i tidslinjen hamnade oftast överst: 19 av 24 försök i Chromium och WebKit vid 393 och 1280 px, både före och efter de stora bilderna, men sidan är nu 24 000 px lång på mobil. Efter: samma plats i 24 av 24, även efter ett besök på integritetssidan. Integritetstexten version 1.7 nämner platsen på sidan; Patrik bör läsa stycket "Cookies och lagring på din enhet".
- [x] Granskat utan fel, Chromium och WebKit vid 393x852 och 1280x800: 35 stora bilder, 0 trasiga, inga externa anrop, 0 konsolfel; ruta, bakåt, Escape, tangentbord, omladdning med öppen ruta, sökning med skräptecken, områdesfilter, sparat läge från före ändringen och bild som inte laddas. Ingen vågrät rullning vid 320, 768 och 844 px. axe 0 fel (Chromium, 393 px). Diffen rör inga beroenden, skript, CSP eller CI.
- [ ] `[P3]` Vid 768 px bredd blir texten i några stora kort högre än bilden, och bilden får då grå fält över och under (`1977-arbetsmiljolagen`: 29 px på var sida).
- [x] `[P3]` (löst 2026-12-31, se Granskning utan bakgrund) Krediten på `1919-rostratt` syns nu direkt på kortet, tre rader engelsk licenstext som kapas mitt i. Samma punkt som "Tre bildkrediter" i Språk- och inställningspass 2026-11-25: Patrik godkänner en kortare text.

De fyra andra förslagen ur jämförelsen står redan som `needs-triage`: "Visa i tidslinjen" (nu mer värd, sidan är längre) och kort text eller antal år fel i spelets svar (Födelseår 2026-12-29), strejkdagar per år (Rita kurvan 2026-12-29) och en händelse i taget i helskärm (Arbetsåret 2026-12-29).

## Patriks svar 2026-12-29

Frågan: får ändringarna från 2026-09-08 ligga kvar, och de elva bilderna från 2026-12-23? Svar: "välj själv? gör så att det blir bäst". Alla 70 bilder sedda så som rutan visar dem (Playwright, Chromium, 393x852 och 1280x720).

- [x] Texterna, de 13 händelserna och poddlänkarna från 2026-09-08 ligger kvar: varje uppgift har källa i posten, och de tveksamma rättades 2026-12-23.
- [x] `[P2]` Rutan visar en bild ungefär dubbelt så bred som hög, så höga bilder tappade topp och botten. Sju är beskurna så att ansiktet syns: `1913-pensionsforsakring` (kvinnan i dörren saknade huvud), `1951-3veckor` (en badgäst utan huvud), `1974-las-fml`, `1938-semesterlagen`, `1974-foraldraforsakring`, `1997-industriavtalet` och `2022-nya-las`.
- [x] `[P3]` Fyra är beskurna närmare motivet: `1963-4veckor` (tältet var en prick), `1978-5veckor` (tältet låg utanför miniatyren), `1980-storlockout` (nu går "STREJK" att läsa) och `1944-tco` (publiken i stället för tomma stolar).
- [x] `[P2]` `1995-eu` bytt: EU:s stats- och regeringschefer i Madrid i december 1995, Sveriges första år som medlem, i stället för Ingvar Carlsson på ett möte 2009. CC BY 4.0, licens och namnlista lästa på Commons.
- [x] Övriga bilder i de två omgångarna ligger kvar oförändrade.
- [x] Provat och förkastat: att flytta utsnittet uppåt för alla bilder på en gång. Det räddade porträtten men förstörde bland annat `1898-lo`, `1900-barnsbord` och `1902-storstrejken`.
- [x] `[P3]` (löst 2026-12-31, se Granskning utan bakgrund) Porträtt där rutan fortfarande skär av hår eller haka: `1906-december`, `1889-sap`, `1889-traarbetare`, `1932-sap-makten`, `1983-lontagarfonder` och `2007-ava`. Beskär dem i `MANUAL`, eller låt rutan visa höga bilder hela. Wikimedia svarade 429 på små originalfiler 2026-12-29, så `1951-3veckor` och `1997-industriavtalet` gjordes ur 960 px-versionen med samma beskärning.

## Välj ett förbund 2026-12-30

Byggt efter en jämförelse med Trade Union Ancestors, University of Washingtons Mapping American Social Movements, Marxists.org, Wikitrivia och TimelineJS3. Playwright mot `vite preview --mode gh`: Chromium och WebKit (Playwright) vid 393x852 och 1280x800. Skripten ligger utanför repot. Riktig telefon och skärmläsare inte provade.

- [x] `[P2]` Listan "Välj ett förbund" under födelseåret: 21 förbund, en panel med när förbundet bildades och vad det växte fram ur, händelser i tidslinjen, källor, och märken i tidslinjen med knappen "Visa i tidslinjen". Mätt i båda motorerna och bredderna: IF Metall ger märken för 1888, 1891, 1993, 1994 och 2006, knappen rullar till 1888 och flyttar fokus dit, Teslastrejken öppnas ur panelen och bakåt ger fokus tillbaka på knappen, Byggnads 2024 står efter den sista händelsen, födelseår och förbund samtidigt, sökning, Världen och noll träffar. Valet syns varken i adressen, `history.state` eller lagring och är borta efter omladdning. Ingen vågrät rullning vid 320 px för något av förbunden. axe 0 fel med IF Metall valt, hela flödet med tangentbord, 200 % text, tvingade färger och reducerad rörelse (Chromium). Utan val är tidslinjens HTML identisk med den som låg live före ändringen, även med födelseår. Kontroller i `scripts/test_unions.js` och `scripts/test_components.js`, fem av dem sedda falla med koden trasig.
- [x] Varje steg läst i svenska Wikipedia eller förbundets egen historiksida 2026-12-30. Källorna säger olika om två årtal: Elektrikernas namnbyte (1946 eller 1947, därför "sedan 1940-talet") och SHSTF (1976, förbundet självt 1977, står i panelen). `npm run check:links`: 247 adresser, 247 ok.
- [x] Skilt från förslaget: länkar till händelser även där texten nämner förbundet (Teslastrejken för Transport, Seko, Fastighets och Elektrikerna, Industriavtalet för IF Metall, Unionen och Sveriges Ingenjörer, statarna för Kommunal, som Lantarbetareförbundet gick upp i 2001). Ingen `mark` i datan: en `label` räcker.
- [ ] `[P3]` `needs-triage` Fackförbundet ST och de övriga TCO- och Saco-förbunden saknas i listan. ST väntar på ett belagt bildandeår.
- [x] `[P2]` (rättad 2026-12-30: strejken avslutades 19 augusti 2026 utan kollektivavtal, läst hos IF Metall, Transport och Dagens Arbete. Två påståenden utan källa är strukna: "en av de längsta" och jämförelsen med tiden före Saltsjöbadsavtalet. Källorna skiljer sig: Seko uppges skriva att de flesta köptes ut, IF Metall att alla strejkande gjorde det, därför "enligt förbundet".) `2023-tesla` är inaktuell: IF Metalls förbundsstyrelse beslutade i augusti 2026 att avsluta strejken mot Tesla, eftersom så få strejkade att den inte längre hade verkan (Fastighets nyhet "Sympatiåtgärder på Tesla dras tillbaka").
- [x] `[P2]` (granskning samma dag, kontroll i `test_components.js` som föll före) Med ett förbund valt hamnade man fel efter omladdning, efter spelet och bakåt, och efter integritetspolicyn och bakåt: panelen och märkena är borta då, men platsen sparades i pixlar. IF Metall: från TCO 1944 till sjukförsäkringen 1955. Nu sparas kortet, och samma kort står på samma pixel efteråt i Chromium och WebKit vid 393 och 1280 px. Utan förbund är rullningen som live före (ruta bakåt och framåt, de tre vyerna, omladdning, äldre sparat läge, direktlänk), även i Firefox.
- [x] `[P3]` (granskning samma dag) WebKits CSP-fel om en stilmall är inget fel på sajten: konsolen är tom tills Playwright tar en skärmbild, och då kommer felet, live och lokalt.
- [x] `[P3]` (byggt 2026-12-30, se "I dag på lagkorten 2026-12-30") "Gäller i dag" på lagkorten: vad lagen säger nu, till exempel semesterlagen. Nyttigt på kurs, men varje rad måste kontrolleras och hållas aktuell.
- [ ] `[P3]` `needs-triage` Länkar till originaldokument, som partiprogram och kongressprotokoll. Trovärdigt, men få märker det.

Tre andra förslag ur jämförelsen står redan som `needs-triage`: "Visa i tidslinjen" för födelseåret (Födelseår 2026-12-29), nu enkel att bygga med samma funktion som förbunden, karta (Arbetsåret 2026-12-29) och strejkdagar per år (Rita kurvan 2026-12-29).

## Strejkkartan 2026-12-30

Vald efter en jämförelse med University of Washingtons strejkkartor, Labor Action Tracker (Cornell), WISERD UnionMaps och TimeMapper. Parkerades först utan webbläsarkontroll, granskad och publicerad samma dag.

- [x] `[P2]` Vyn "Karta: strejkade de på din ort?": sök en ort eller tryck på Sverigekartan och se kända strejker och lockouter 1859 till 1938, år för år. Byggd: datan, sökning, karta, årsreglage, uppspelning, ortens diagram och "Om siffrorna". `npm test` och bygget går igenom, skärmbilder sedda vid 393 och 1280 px, första laddningen växer med 1,3 KB. Använd i Chromium och WebKit vid 393 och 1280 px och i Firefox vid 1280 px: tangentbord, tryck, udda sökord, uppspelning, omladdning, bakåt och framåt, axe 0 fel, 320 px, 200 % text och tvingade färger (Chromium).
- [x] `[P2]` (granskning samma dag, kontroll i `test_strikes.js` som föll före) Ett tryck på Malmös stora prick valde Rönneholm, en liten ort under den. Avståndet räknas nu från prickens kant, och namnen på kartan går att trycka på.
- [x] `[P2]` (granskning samma dag, kontroll i `test_strikes.js` som föll före) Namn på orter utanför kartans kant kapades ("Karlsk"), i nästan varje närbild: 12 av 18 provade orter vid 393 px, nu 0.
- [x] `[P3]` (granskning samma dag) På telefon rullade den valda orten ut ur bild när svaret kom; nu syns pricken, namnet och början av diagrammet. Med 200 % text gick 1920 och 1938 ihop under diagrammet. "Kända arbetsnedläggelser i landet" har versal.
- [x] Datafilen byggd om från källan vid granskningen: samma innehåll.
- [x] Datan granskad 2026-12-30: DataverseNL, doi 10.34894/49KG6B, CC0 enligt deras API. 4 686 rader, 8 546 arbetsnedläggelser, varav 93 utan plats. Filen saknar län, Stockholm är märkt oprecist från 1903 och samma stad står under flera stavningar (Helsingborg 111, Hälsingborg 77). Hur det är löst står i `scripts/build_strikes.py`.
- [ ] `[P3]` `needs-triage` Karta med bara tidslinjens egna händelser. Enklare, men få av de 77 har en tydlig plats.
- [ ] `[P3]` `needs-triage` Spel där gruppen förhandlar: välj väg 1906, 1909 eller 1938 och se vad som hände. Bra på kurs, kräver mycket text med källor.
- [ ] `[P3]` `needs-triage` "På dagen": händelsen som hände i dag. Datafilen saknar datum, och de flesta dagar blir tomma.

Förlorade arbetsdagar per år står redan som `needs-triage` (Rita kurvan 2026-12-29). Nytt: Medlingsinstitutets tabell uppges täcka 1965 till 2025.

## I dag på lagkorten 2026-12-30

Vald efter en jämförelse med Lagen.nu, Full Fact, BLS Monthly Labor Review, US National Archives, University of Washingtons kartor, Wikitrivia och TimelineJS3. I det som lästes där visade ingen, händelse för händelse, vad en gammal rättighet har blivit.

- [x] `[P2]` 22 lag- och avtalskort har raden "I dag:" med vad lagen säger nu, till exempel 1938 års två veckor: "25 semesterdagar om året." Rutan och händelsesidan har en längre mening, paragrafen som länk till riksdagen.se och kontrolldatumet, och födelseårets panel visar raden för fem av sex rättigheter. Alla paragrafer lästa i riksdagens text 2026-12-30. Playwright (Chromium, 393x852 och 1280x800) mot `vite preview --mode gh`: exakt 22 kort skiljer sig från live, sökningen på `semester` ger 6 träffar, bakåt ger fokus tillbaka på kortet, spelet visar raden först bakom "Läs mer", axe 0 fel på tidslinje, ruta, födelseår och händelsesida, 0 konsolfel, ingen vågrät rullning. 200 % text, 320 px och tvingade färger provade. Kontroller i `test_today.js`, `test_components.js`, `test_prerender.js` och `test_helpers.py`. WebKit, Firefox, riktig telefon och skärmläsare inte provade.
- [x] `npm run check:laws`: 16 rader i 11 lagar, 0 fel. Regeringsformen trycks om 2027-04-01, och de två citerade paragraferna har samma ordalydelse i den nya texten.
- [x] `[P2]` (granskning samma dag) `1973-styrelserepresentation` sa att de anställda har rätt till två platser i styrelsen, men inte att beslutet tas av ett lokalt fack med kollektivavtal med företaget (6 §). På en arbetsplats utan avtal blev det fel. Nu står det i rutan och på händelsesidan. Övriga 15 rader stämmer med lagtexten.
- [x] `[P2]` (granskning samma dag, kontroll i `test_helpers.py` som föll före) `npm run check:laws` missade en ändring när citatet också stod i en annan paragraf. Det gällde tre citat, bland dem tolvmånadersgränsen i LAS 5 a §, som även står i 15 och 25 §§. Nu fälls sådana citat, och de tre är längre.
- [x] Granskat utan fel, Chromium och WebKit vid 393x852 och 1280x800: 22 kort, rutan och lagens länk (med Tab i Chromium; WebKit hoppar över länkar med Tab, som Safari gör från början), bakåt, Escape, omladdning med öppen ruta och mitt i tidslinjen, skräp i sökfältet, sparat läge utan `card`, födelseåret, händelsesidor. 0 konsolfel, ingen vågrät rullning. Diffen rör inga beroenden, externa anrop, CSP eller CI.
- [ ] `[P3]` `needs-triage` Kör `npm run check:laws` då och då, till exempel vid årsskiftet. Inte schemalagt: ett nytt automatiskt jobb är Patriks beslut.
- [ ] `[P3]` `needs-triage` Smakfråga till Patrik: är "I dag:" rätt ord, och ska raden stå på alla sex semesterkorten eller bara på 1938?
- [ ] `[P3]` `needs-triage` Ett filter som bara visar korten med "I dag". Enkelt nu när datan finns, men nära temaknapparna som Patrik sagt nej till.
- [ ] `[P3]` Med 200 % text vid 320 px är titeln på `2023-tesla` 21 px bredare än kortet. Samma sak live före ändringen.

Fyra andra förslag ur jämförelsen står redan som `needs-triage`: "Visa i tidslinjen" för födelseåret och kort text eller antal år fel i spelets svar (Födelseår 2026-12-29), förlorade arbetsdagar per år (Rita kurvan 2026-12-29) och förhandlingsspelet (Strejkkartan 2026-12-30).

## Granskning utan bakgrund 2026-12-31

En agent använde sajten live som förstagångsbesökare i Chromium vid 393 och 1280 px, utan att läsa repot. Fynden är agentens och inte omprövade, utom Arbetsåret som byggdes om samma dag.

- [x] `[P2]` (2026-12-31) Första skärmen: en huvudknapp (spelet), de andra tre som länkar, födelseår och förbund hopfällda. Första händelsen börjar 586 px ner på telefon (742 före) och 498 px på dator (630 före).
- [x] `[P2]` (2026-12-31) Genvägar till de tre epokerna, klistrade överst. Sidan är 26 700 px på telefon (25 300 före) och 20 800 på dator (19 300): texten är större och alla kort har förklaring.
- [x] `[P2]` (2026-12-31) Stämde: 17 små kort visade bara rubrik. Alla kort visar nu hela den korta texten, även de 25 mellanstora som kapades vid två rader.
- [x] `[P3]` (2026-12-31) Födelseåret säger först hur många av rättigheterna i listan som är äldre än besökaren, och under listan hur många händelser som kommit efter.
- [x] `[P3]` (2026-12-31) Fotograf och licens står i rutan, kortet säger bara vad bilden visar. Den långa engelska texten på `1919-rostratt` finns kvar i rutan, se "Tre bildkrediter" i Språk- och inställningspass 2026-11-25.
- [x] `[P3]` (2026-12-31) Rutan visar hela bilden, så inget porträtt är beskuret.
- [x] `[P3]` (2026-12-31) Ikonerna på korten och raden om "I dag" är borta. Länkarna i rutan säger vart de går i stället för "Läs mer".
- [ ] `[P3]` `needs-triage` Epokrubriken "Förvaltande" är oklar. Namnet är Patriks.

## Designgenomgång 2026-12-31

Mot `RULEBOOK.md` i webbverkstad (regel inom parentes). Före och efter: `C:\dev\tidslinje-granskning-2026-12-31\`.

- [x] Röd kant till vänster på varje kort med runda hörn (11.7).
- [x] Datorns systemtypsnitt i allt utom loggan, Georgia på händelsesidorna och Fraunces på integritetssidan (T1, 11.3). Nu Archivo överallt.
- [x] Text på 11 till 12 px i korten (T4), sökfält under 16 px som får iPhone att zooma (K8).
- [x] Fyra hörnradier och fem skuggor utan ordning (K1, 11.4).
- [x] Centrerat sidhuvud, dekorstreck och spärrade versaler vid epokrubrikerna (L1, 11.6, 11.8), pilar i knappar och mittpunkt mellan uppgifter (11.13).
- [x] Wikipedias W stod framför länkar till riksdagen och tidningar.
- [ ] `[P3]` `needs-triage` Grindens kvarvarande fynd: ingen `schema.org`-data (X2), och utan JavaScript syns bara en laddningstext (M7). Händelsesidorna under `h/` läses utan JavaScript.
- [ ] `[P3]` `needs-triage` Större riktning, inte byggt: låt första skärmen ledas av en bild ur tidslinjen (I17), till exempel LO-skylten eller 1909. Kräver att Patrik väljer bild.
- [ ] `[P3]` `needs-triage` De fyra vyernas rubriker är fortfarande centrerade: Arbetsårets utseende är godkänt, och de ska vara lika.
