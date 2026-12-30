"""Jämför "I dag"-raderna i today.json med lagtexten hos riksdagen.  Kör:  npm run check:laws

Bara Pythons standardbibliotek. Ligger utanför `npm test`, som ska gå utan nät.
Varje rad bär ordagranna citat (`quotes`) ur paragrafen den bygger på. Skriptet
avslutar med kod 1 när ett citat saknas eller står i flera paragrafer, lagen är upphävd eller inte gick att hämta.
Läs då paragrafen, rätta raden och citatet, och sätt `checked` till dagens datum.
En ändring som är beslutad men inte har börjat gälla skrivs ut utan att fälla.

Gräns: ett nytt undantag i en annan paragraf märks inte, bara ändrad ordalydelse.
"""
import json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

TODAY = Path(__file__).parent.parent / "src/data/today.json"
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; tidslinje-lagkontroll/1.0)"}


def squash(text):
    return " ".join(text.split())


def problems(text, quotes):
    """(fel, kommande ändringar) för en lags hela text."""
    repealed = re.search(r"^Upphävd:.*", text.split("\nKälla:")[0], re.M)
    if repealed:
        return [squash(repealed[0])], []
    errors, coming = [], []
    # En paragraf som ska ändras står två gånger, den gamla märkt "/Upphör att gälla U:datum/".
    sections = [squash(s) for s in re.split(r"\n(?=\d+ ?[a-z]? §)", text)]
    reprint = re.search(r"/Ersätts genom omtryck U:([\d-]+)/", text)
    for quote in quotes:
        hits = [s for s in sections if quote in s]
        ends = [re.match(r"\S+(?: [a-z])? § ?/Upphör att gälla U:([\d-]+)/", s) for s in hits]
        if not hits:
            errors.append(f'saknas: "{quote}"')
        elif len({re.match(r"\d+ ?[a-z]? §|", s)[0] for s in hits}) > 1:
            errors.append(f'står i flera paragrafer: "{quote}"')
        elif all(ends):
            coming.append(f'ändras {ends[0][1]}: "{quote}"')
        # Vid omtryck står hela den nya lagen efter den gamla.
        elif reprint and len(hits) < 2:
            coming.append(f'ändras {reprint[1]}: "{quote}"')
    return errors, coming


def fetch(sfs):
    url = f"https://data.riksdagen.se/dokument/sfs-{sfs}.text"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=60) as res:
            return res.read().decode("utf-8")
    except Exception as err:  # nätfel, 404, tidsgräns: inget är kontrollerat
        return err


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    entries = json.loads(TODAY.read_text("utf-8"))
    laws = sorted({e["sfs"] for e in entries})
    with ThreadPoolExecutor(4) as pool:
        texts = dict(zip(laws, pool.map(fetch, laws)))
    failed = 0
    for entry in entries:
        text = texts[entry["sfs"]]
        errors, coming = ([f"kunde inte hämtas: {text}"], []) if isinstance(text, Exception) else problems(text, entry["quotes"])
        failed += len(errors)
        for line in errors + coming:
            print(f'{entry["sfs"]} {entry["law"]} ({entry["events"][0]}) {line}')
    print(f"{len(entries)} rader i {len(laws)} lagar: {failed} fel")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
