"""Snabbkoll på textparsningen i download-images.py.  Kör:  python scripts/test_helpers.py

Bara de två funktioner som faktiskt kan gå sönder tyst: filnamnsutvinningen ur
en Commons-URL (fel filnamn = credit på fel bild) och städningen av
upphovsmansfältet. Nätverksdelarna testas inte, dem ser man direkt när de fallerar.
"""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "dl", Path(__file__).parent / "download-images.py"
)
dl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(spec and dl)

# Thumbnail och original ska ge samma filnamn, och procentkodning ska avkodas.
assert dl.commons_filename(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Olof_Palme.jpg/800px-Olof_Palme.jpg"
) == "Olof_Palme.jpg"
assert dl.commons_filename(
    "https://upload.wikimedia.org/wikipedia/commons/a/a5/Olof_Palme.jpg"
) == "Olof_Palme.jpg"
assert dl.commons_filename(
    "https://upload.wikimedia.org/wikipedia/commons/a/a5/Sm%C3%A5.jpg"
) == "Små.jpg"

# Commons dubblerar ofta upphovsmannen — en gång räcker.
assert dl.tidy_artist("Unknown author Unknown author") == "Okänd upphovsman"
assert dl.tidy_artist("Xauxa Xauxa") == "Xauxa"
assert dl.tidy_artist("Viktor Bulla") == "Viktor Bulla"
assert dl.tidy_artist("") == "Okänd upphovsman"
# Får inte kapa namn som råkar bestå av två lika långa delar.
assert dl.tidy_artist("Anna Andersson") == "Anna Andersson"

assert dl.html_to_text("<a href='#'>Jan  Norrman</a> &amp; co") == "Jan Norrman & co"

# Datakontroll: bildfilen döps efter händelsens id, så ett id med å/ä/ö ger ett
# filnamn med å/ä/ö — vilket har brutit renderingen förut. Id:t "1919-rösträtt"
# gjorde dessutom att skriptet aldrig hittade den redan nedladdade
# "1919-rostratt.webp" och laddade ner den om och om igen.
import json
events = json.loads((Path(__file__).parent.parent / "src/data/events.json").read_text("utf-8"))
for ev in events:
    assert ev["id"].isascii(), f"id måste vara ren ASCII: {ev['id']}"
    if ev.get("image", "").startswith("images/"):
        assert ev["image"] == f"images/{ev['id']}.webp", \
            f"bildnamn måste följa id: {ev['id']} har {ev['image']}"
        # Korten visar miniatyren, saknas den blir kortet utan bild i produktion.
        assert (Path(__file__).parent.parent / "public/images/thumbs" / f"{ev['id']}.webp").exists(),             f"miniatyr saknas, kör download-images.py: {ev['id']}"
        if ev["size"] == "large":
            assert (Path(__file__).parent.parent / "public/images/cards" / f"{ev['id']}.webp").exists(), \
                f"stor kortbild saknas, kör download-images.py: {ev['id']}"
    credit = ev.get("imageCredit")
    if credit:
        assert credit.get("by") and credit.get("source"), \
            f"credit utan upphovsman eller källa: {ev['id']}"
    # En bild utan credit får inte publiceras — licenserna kräver namngivning.
    assert not (ev.get("image") and not credit), f"bild utan credit: {ev['id']}"

# En avbruten körning lämnar bildfiler på disk utan kredit i events.json. Nästa
# körning ska hämta krediten, inte publicera bilden utan upphovsman.
import contextlib, io, tempfile
with tempfile.TemporaryDirectory() as tmp:
    tmp = Path(tmp)
    dl.EVENTS, dl.IMAGES_DIR, dl.THUMBS_DIR, dl.CARDS_DIR = tmp / "events.json", tmp, tmp / "thumbs", tmp / "cards"
    fetched, blocked = "1928-kollektivavtalslagen", "1968-komvux"
    for eid in (fetched, blocked):
        dl.Image.new("RGB", (10, 10)).save(tmp / f"{eid}.webp", "WEBP")
    dl.EVENTS.write_text(json.dumps([{"id": fetched}, {"id": blocked}]), "utf-8")
    real_save_webp, dl.save_webp = dl.save_webp, lambda *a, **k: True      # inget nät i testet
    with contextlib.redirect_stdout(io.StringIO()):
        dl.main()
    first, second = json.loads(dl.EVENTS.read_text("utf-8"))
    assert first["image"] and first["imageCredit"]["by"], "bild utan kredit efter avbruten körning"
    assert "image" not in second, "spärrad händelse fick en bild ur en kvarlämnad fil"

# Fel mitt i en körning. Nätet är utbytt: `on_get` svarar i stället för requests.
class Reply:
    status_code, headers = 200, {}
    def __init__(self, content=b"", data=None):
        self.content, self.data = content, data
    def json(self):
        if self.data is None:
            raise ValueError("felsida, inte JSON")
        return self.data

png = io.BytesIO()
dl.Image.new("RGB", (10, 10)).save(png, "PNG")

def run(events, on_get):
    """Kör main() i en egen mapp och ger tillbaka events.json efteråt."""
    with tempfile.TemporaryDirectory() as tmp:
        dl.EVENTS, dl.IMAGES_DIR, dl.THUMBS_DIR, dl.CARDS_DIR = Path(tmp) / "events.json", Path(tmp), Path(tmp) / "thumbs", Path(tmp) / "cards"
        dl.EVENTS.write_text(json.dumps(events), "utf-8")
        dl.requests.get, dl.time.sleep = on_get, lambda s: None
        with contextlib.redirect_stdout(io.StringIO()):
            try:
                dl.main()
            except KeyboardInterrupt:
                pass
        return json.loads(dl.EVENTS.read_text("utf-8"))

dl.save_webp = real_save_webp
first, second = "1928-kollektivavtalslagen", "1936-forhandlingsratt"

# En rättelse i events.json medan skriptet väntar på nätet står kvar.
def edited_meanwhile(url, **k):
    now = json.loads(dl.EVENTS.read_text("utf-8"))
    now[0]["long"] = "rättad för hand"
    dl.EVENTS.write_text(json.dumps(now), "utf-8")
    return Reply(png.getvalue())
after = run([{"id": first, "long": "gammal"}], edited_meanwhile)[0]
assert after["long"] == "rättad för hand", "skriptet skrev över en ändring gjord under körningen"
assert after["image"] and after["imageCredit"]["by"]

# Avbryts körningen på andra bilden är den första redan sparad med kredit.
replies = [Reply(png.getvalue())]
def killed(url, **k):
    if not replies:
        raise KeyboardInterrupt
    return replies.pop()
after = run([{"id": first}, {"id": second}], killed)
assert after[0].get("imageCredit"), "en avbruten körning tappade krediten på färdiga bilder"
assert "image" not in after[1]

# En extern bild är vald för hand och byts inte.
external = {"id": first, "image": "https://exempel.se/b.jpg", "imageCredit": {"by": "A, CC0", "source": "https://exempel.se"}}
assert run([external], lambda url, **k: Reply(png.getvalue())) == [external], "en handvald extern bild byttes ut"

# Felsida med status 200, felsvar i JSON, och ett svar utan licens: ingen kredit, ingen krasch.
half = {"query": {"pages": {"1": {"imageinfo": [{}]}}}}
for reply in (Reply(b"<html>"), Reply(data={"error": {}}), Reply(data=half)):
    dl.requests.get = lambda url, **k: reply
    with contextlib.redirect_stdout(io.StringIO()):
        assert dl.commons_credit("https://x.se/a.jpg") is None, "kredit utan belagd licens"

# Kortbilden: breda bilder blir 8:5, höga behålls hela, ingen förstoras.
with tempfile.TemporaryDirectory() as tmp:
    dl.CARDS_DIR = Path(tmp) / "cards"
    for size, want in {(800, 400): (640, 400), (800, 600): (640, 400), (400, 300): (400, 250),
                       (500, 800): (250, 400), (100, 120): (100, 120)}.items():
        src = Path(tmp) / f"{size[0]}x{size[1]}.webp"
        dl.Image.new("RGB", size).save(src, "WEBP")
        dl.save_card(src)
        with dl.Image.open(dl.CARDS_DIR / src.name) as img:
            assert img.size == want, f"kortbild av {size} blev {img.size}, väntat {want}"

    dl.Image.new("RGB", (800, 440)).save(Path(tmp) / "1995-eu.webp", "WEBP")
    dl.save_card(Path(tmp) / "1995-eu.webp")
    with dl.Image.open(dl.CARDS_DIR / "1995-eu.webp") as img:
        assert img.size == (640, 352), "gruppfotot ska visas helt"

# En händelse med size large får sin kortbild när skriptet körs, andra inte.
with tempfile.TemporaryDirectory() as tmp:
    tmp = Path(tmp)
    dl.EVENTS, dl.IMAGES_DIR, dl.THUMBS_DIR, dl.CARDS_DIR = tmp / "events.json", tmp, tmp / "thumbs", tmp / "cards"
    done = [{"id": size, "size": size, "image": f"images/{size}.webp", "imageCredit": {"by": "A", "source": "s"}} for size in ("large", "medium")]
    for ev in done:
        dl.Image.new("RGB", (10, 10)).save(tmp / f"{ev['id']}.webp", "WEBP")
    dl.EVENTS.write_text(json.dumps(done), "utf-8")
    with contextlib.redirect_stdout(io.StringIO()):
        dl.main()
    assert [p.name for p in dl.CARDS_DIR.iterdir()] == ["large.webp"]

# Går skrivningen sönder halvvägs är den gamla filen hel.
with tempfile.TemporaryDirectory() as tmp:
    old = Path(tmp) / "a.webp"
    old.write_text("hel")
    def half_written(path):
        path.write_text("ha")
        raise OSError("disken är full")
    try:
        dl.write_whole(old, half_written)
    except OSError:
        pass
    assert old.read_text() == "hel"

# Länkkontrollen (check_links.py) körs för hand eftersom den kräver nät. Här
# prövas bara det som avgör vad den säger: en spärr mot skript (403) är inte en
# död länk (404), och varje länk och bildkälla i datafilen kommer med.
spec = importlib.util.spec_from_file_location("cl", Path(__file__).parent / "check_links.py")
cl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cl)
assert [cl.verdict(s) for s in (200, 301, 404, 410)] == [cl.OK, cl.OK, cl.DEAD, cl.DEAD]
assert [cl.verdict(s) for s in (401, 403, 429)] == [cl.BLOCKED] * 3
assert [cl.verdict(s) for s in (None, 400, 500, 503)] == [cl.UNSURE] * 4
assert cl.ascii_url("https://sv.wikipedia.org/wiki/Seskarö-upproret?a=1#b") == "https://sv.wikipedia.org/wiki/Seskar%C3%B6-upproret?a=1#b"
assert cl.ascii_url("https://x.se/a%C3%B6_(b)") == "https://x.se/a%C3%B6_(b)"
found = cl.targets(events)
assert len(found) == sum(len(ev["links"]) for ev in events) + sum(1 for ev in events if ev.get("imageCredit"))
assert cl.targets([{"id": "a", "links": [{"type": "wiki", "url": "u"}], "imageCredit": {"source": "s"}}]) ==     [("a", "wiki", "u"), ("a", "bildkälla", "s")]
assert cl.targets([], [{"id": "f", "sources": [{"label": "l", "url": "u"}]}]) == [("f", "förbund", "u")]
assert cl.targets([], [], [{"events": ["a", "b"], "url": "u"}]) == [("a", "lag", "u")]

# Lagkontrollen (check_laws.py) kräver också nät. Här prövas vad den säger om en lagtext.
spec = importlib.util.spec_from_file_location("laws", Path(__file__).parent / "check_laws.py")
laws = importlib.util.module_from_spec(spec)
spec.loader.exec_module(laws)
law = "Lag\n\nKälla: X\n\n1 § Högst 40\ntimmar.\n\n"
old, new = "2 § /Upphör att gälla U:2027-04-01/\nFem dagar.\n\n", "2 § /Träder i kraft I:2027-04-01/\n%s dagar.\n"
assert laws.problems(law, ["Högst 40 timmar"]) == ([], []), "radbrytningen i lagtexten räknas inte"
assert laws.problems(law, ["Högst 38 timmar"]) == (['saknas: "Högst 38 timmar"'], [])
assert laws.problems(law + old + new % "Sex", ["Fem dagar"]) == ([], ['ändras 2027-04-01: "Fem dagar"'])
assert laws.problems(law + old + new % "Fem", ["Fem dagar"]) == ([], []), "samma ordalydelse efter ändringen"
reprint = law.replace("1 §", "/Ersätts genom omtryck U:2027-04-01/\n1 §")
assert laws.problems(reprint, ["Högst 40 timmar"]) == ([], ['ändras 2027-04-01: "Högst 40 timmar"'])
assert laws.problems(reprint + law, ["Högst 40 timmar"]) == ([], [])
assert laws.problems(law + "2 § Högst 40 timmar.\n", ["Högst 40 timmar"]) == (['står i flera paragrafer: "Högst 40 timmar"'], []), "annars döljer den ena att den andra ändras"
assert laws.problems(law.replace("Källa", "Upphävd: 2009-01-01\nKälla"), ["Högst 40 timmar"]) == (["Upphävd: 2009-01-01"], [])

print(f"alla kontroller OK ({len(events)} händelser)")
