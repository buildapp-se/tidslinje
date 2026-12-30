# /// script
# requires-python = ">=3.11"
# dependencies = ["openpyxl", "pyproj", "pyshp", "shapely>=2.1"]
# ///
"""Gör src/data/strikes.json till strejkkartan. Körs för hand, inte i bygget:

  uv run --no-project scripts/build_strikes.py MAPP

MAPP är en tom mapp utanför repot med tre hämtade filer:

  strikes.xlsx  https://dataverse.nl/api/access/datafile/576482  (CC0, doi 10.34894/49KG6B)
  ne0.zip       https://naciscdn.org/naturalearth/10m/cultural/ne_10m_admin_0_countries.zip
  ne1.zip       https://naciscdn.org/naturalearth/10m/cultural/ne_10m_admin_1_states_provinces.zip
                (Natural Earth, public domain)

Källans fil har inga län. Länet räknas ut ur koordinaten och är alltså dagens.
Kartans enhet är 100 meter i SWEREF 99 TM, räknat från konturens nordvästra hörn.
"""
import json, math, re, sys
from collections import Counter, defaultdict
from pathlib import Path

import openpyxl, shapefile, shapely
from pyproj import Transformer
from shapely.geometry import Point, shape

ROWS, UNIT = 4686, 100
# Samma namn inom 12 km är samma ort: källan har ibland två koordinater för den.
SAME = 12_000

LAN = {
    "Blekinge": "Blekinge län", "Dalarna": "Dalarnas län", "Gotland": "Gotlands län", "Gävleborg": "Gävleborgs län",
    "Halland": "Hallands län", "Jämtland": "Jämtlands län", "Jönköping": "Jönköpings län", "Kalmar": "Kalmar län",
    "Kronoberg": "Kronobergs län", "Norrbotten": "Norrbottens län", "Orebro": "Örebro län", "Skåne": "Skåne län",
    "Stockholm": "Stockholms län", "Södermanland": "Södermanlands län", "Uppsala": "Uppsala län", "Värmland": "Värmlands län",
    "Västerbotten": "Västerbottens län", "Västernorrland": "Västernorrlands län", "Västmanland": "Västmanlands län",
    "Västra Götaland": "Västra Götalands län", "Östergötland": "Östergötlands län",
}

# Har en koordinat i källan men är inget man kan sätta en prick på.
REGIONS = {"Norrbotten", "Värmland", "Dalslands kanal"}

# Källan blandar gammal och ny stavning och har skrivfel, så att till exempel
# Helsingborg och Hälsingborg var två orter med 111 och 77. Sammanslagna för hand
# 2026-12-30 ur en lista på liknande namn inom 12 km. Orter som bara ligger på samma
# koordinat (Kramfors och Lunde) är inte samma ort och står kvar var för sig.
SPELLING = {
    "Alvesta": "Alfvesta", "Annelöv": "Annelöf", "Arlöv": "Arlöf", "Billesholm": "Billenholm", "Bjuv": "Bjuf", "Bjärnum": "Bjärnrum",
    "Dalby": "Dalby socken", "Eslöv": "Eslöf", "Finspång": "Finspong", "Forshaga": "Forshags", "Fritsla": "Fritala",
    "Frötuna": "Frötunn", "Furuögrund": "Furnögrund", "Gillberga": "Gilleberga", "Glumslöv": "Glumslöf", "Gustavshamn": "Gustafshamn",
    "Gårda": "Gärda", "Gällivare": "Gellivare", "Gävle": "Gefle", "Helsingborg": "Hälsingborg", "Hjelmedal": "Hjelmdal",
    "Huvudsta": "Hufvudsta", "Höör": "Hör", "Iggesund": "Iggsund", "Johannedal": "Johannesdal", "Johannishus": "Johanneshus",
    "Jukkasjärvi": "Jukkaskärvi", "Järpen": "Hjärpen", "Järved": "Jerved", "Järvsö": "Järfsö", "Kinne-Kleva": "Kinnekleva|Kinne-Kleve",
    "Koskullskulle": "Korskullskulle", "Kvitsle": "Kvitsele", "Kävlinge": "Kjeflinge|Kjäflinge|Käflinge", "Lidingö": "Lidingön",
    "Lindome": "Londome", "Los": "Loos socken", "Ludvika": "Ludviks", "Malmberget": "Malmberger", "Märserum": "Merserum",
    "Nederkalix": "Neder-Kalix", "Nedertorneå": "Neder-Torneå", "Nässjö": "Nassjö", "Nättraby": "Nättarby", "Nödinge": "Nördinge",
    "Olofström": "Olovström", "Osby": "Onsby", "Oskarström": "Oscarsström|Oskarsström", "Ovansjö": "Ofvansjö", "Porjus": "Porljus",
    "Rottneros": "Bottneros", "Sandarne": "Sandarno", "Sankt Ibb": "S:t Ibb", "Sireköpinge": "Sireköping", "Skivarp": "Skifarp",
    "Skruv": "Skruf", "Skultuna": "Skulltuna", "Skänninge": "Skeninge|Skenninge", "Stidsvig": "Stridsvig", "Sävsjö": "Säfsjö|Särfsjö",
    "Sävsjöström": "Säfsjöström", "Toarp": "Toarps socken", "Tomelilla": "Tomellilla", "Trelleborg": "Trälleborg",
    "Undersåker": "Underåker", "Vinslöv": "Vinslöf", "Vissefjärda": "Vissfjärda", "Vitsaniemi": "Vitsanniemi",
    "Vivstavarv": "Vifstavarf|Vifsta varf", "Vänersborg": "Venersborg", "Västervik": "Vestervik", "Västervåla": "Väster-Våla",
    "Västerås": "Vesterås", "Ytterån": "Ytterå", "Älmhult": "Elmhult", "Älvkarleby": "Älfkarleby",
    "Ängelholm": "Engelholm|Ängelholm m omnejd", "Åsarna": "Åsarne", "Örtofta": "Örtofts", "Östra Grevie": "Östra Grefvie",
    "Överkalix": "Öfver-Kalix", "Övedskloster": "Öfvedskloster",
}
MODERN = {old: new for new, olds in SPELLING.items() for old in olds.split("|")}


def tidy(name):
    """Källans förkortningar utskrivna och tillägg i parentes (län, järnväg) borttagna."""
    name = re.sub(r"\s*\(.*$", "", re.sub(r"\s+", " ", name)).strip()
    for short, full in ((r"^V(\.|:a)? ", "Västra "), (r"^Ö ", "Östra "), (r"^St ", "Stora "), (r" s:n$", " socken")):
        name = re.sub(short, full, name)
    return name


def read_rows(path):
    raw = list(openpyxl.load_workbook(path, read_only=True, data_only=True).worksheets[0].iter_rows(values_only=True))
    rows = [dict(zip(raw[0], r)) for r in raw[1:] if r[0] is not None]
    total = sum(r["n_stoppages"] for r in rows)
    if len(rows) != ROWS or total <= 8000 or not all(1859 <= r["year"] <= 1938 for r in rows):
        sys.exit(f"Stopp: {len(rows)} rader och {total} arbetsnedläggelser, väntade {ROWS} och fler än 8000")
    return rows, total


def sweden(path, code, to_map):
    """{namn: yta} i SWEREF 99 TM ur ett av Natural Earths skikt."""
    return {r.record["name"] if "name" in r.record.as_dict() else r.record["NAME"]: shapely.transform(shape(r.shape.__geo_interface__), to_map, interleaved=False)
            for r in shapefile.Reader(str(path)).iterShapeRecords() if r.record[code] in ("SE", "SWE")}


def main(folder):
    sys.stdout.reconfigure(encoding="utf-8")
    rows, total = read_rows(folder / "strikes.xlsx")
    to_map = Transformer.from_crs(4326, 3006, always_xy=True).transform
    counties = sweden(folder / "ne1.zip", "iso_a2", to_map)
    assert counties.keys() == LAN.keys(), counties.keys() ^ LAN.keys()
    # Mindre öar än 2 km² syns inte i kartans skala.
    outline = [p for p in sweden(folder / "ne0.zip", "ADM0_A3", to_map)["Sweden"].simplify(500).geoms if p.area > 2e6]
    west, _, _, north = shapely.unary_union(outline).bounds
    to_xy = lambda e, n: (round((e - west) / UNIT), round((north - n) / UNIT))

    # Rader som källan inte kunde placera räknas i landets summa men får ingen prick.
    # "nonspec" ensamt räcker inte: källan sätter det på Stockholm varje år från 1903,
    # eftersom staden består av flera platser, och koordinaten finns där.
    unplaced, groups = Counter(), defaultdict(list)
    for r in rows:
        if r["n_sweref"] is None or r["notfound_location"] or r["placename"] in REGIONS:
            unplaced[r["year"]] += r["n_stoppages"]
            continue
        name = tidy(r["placename"])
        r["at"] = (r["e_sweref"], r["n_sweref"])
        for cluster in groups[MODERN.get(name, name)]:
            if any(math.dist(r["at"], other["at"]) < SAME for other in cluster):
                cluster.append(r)
                break
        else:
            groups[MODERN.get(name, name)].append([r])

    places = []
    for name, clusters in groups.items():
        if len(clusters) > 1:
            print("samma namn på olika håll:", name, [(c[0]["at"], len(c)) for c in clusters])
        for cluster in clusters:
            years, spots = Counter(), Counter()
            for r in cluster:
                years[r["year"]] += r["n_stoppages"]
                spots[r["at"]] += r["n_stoppages"]
            at = spots.most_common(1)[0][0]
            county = min(counties, key=lambda c: counties[c].distance(Point(at)))
            also = sorted({tidy(r["placename"]) for r in cluster} - {name})
            series = [value for pair in sorted(years.items()) for value in pair]
            places.append([name, sorted(LAN.values()).index(LAN[county]), *to_xy(*at), series, *([", ".join(also)] if also else [])])
    places.sort(key=lambda p: (-sum(p[4][1::2]), p[0], p[1]))

    twins = [k for k, n in Counter((p[0], p[1]) for p in places).items() if n > 1]
    unused = set(MODERN) - {tidy(r["placename"]) for r in rows}
    placed = sum(sum(p[4][1::2]) for p in places)
    if twins or unused or placed + unplaced.total() != total:
        sys.exit(f"Stopp: samma namn två gånger i ett län {twins}, stavningar som inte finns {unused}, {placed} + {unplaced.total()} mot {total}")

    path = ""
    for polygon in sorted(outline, key=lambda p: -p.area):
        points = [to_xy(*p) for p in polygon.exterior.coords[:-1]]
        steps = [f"{b[0] - a[0]} {b[1] - a[1]}" for a, b in zip(points, points[1:]) if a != b]
        path += f"M{points[0][0]} {points[0][1]}l{' '.join(steps)}z"
    xs, ys = zip(*(to_xy(*p) for poly in outline for p in poly.exterior.coords))
    data = {
        "rows": len(rows), "total": total, "size": [max(*xs, *(p[2] for p in places)), max(*ys, *(p[3] for p in places))], "outline": path, "counties": sorted(LAN.values()),
        "unplaced": [value for pair in sorted(unplaced.items()) for value in pair], "places": places,
    }
    out = Path(__file__).parent.parent / "src/data/strikes.json"
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
    print(f"{len(places)} orter, {placed} på kartan, {unplaced.total()} utan plats, {total} totalt, {out.stat().st_size} byte")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
