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
    dl.EVENTS, dl.IMAGES_DIR, dl.THUMBS_DIR = tmp / "events.json", tmp, tmp / "thumbs"
    fetched, blocked = "1928-kollektivavtalslagen", "1968-komvux"
    for eid in (fetched, blocked):
        dl.Image.new("RGB", (10, 10)).save(tmp / f"{eid}.webp", "WEBP")
    dl.EVENTS.write_text(json.dumps([{"id": fetched}, {"id": blocked}]), "utf-8")
    dl.save_webp = lambda *a, **k: True      # inget nät i testet
    with contextlib.redirect_stdout(io.StringIO()):
        dl.main()
    first, second = json.loads(dl.EVENTS.read_text("utf-8"))
    assert first["image"] and first["imageCredit"]["by"], "bild utan kredit efter avbruten körning"
    assert "image" not in second, "spärrad händelse fick en bild ur en kvarlämnad fil"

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

print(f"alla kontroller OK ({len(events)} händelser)")
