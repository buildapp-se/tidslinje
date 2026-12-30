"""Går igenom alla länkar och bildkällor i events.json, källorna i unions.json och lagarna i today.json.  Kör:  npm run check:links

Bara Pythons standardbibliotek. Ligger utanför `npm test`, som ska gå utan nät.
Skiljer på tre utfall, eftersom de kräver olika saker av den som läser:

  död      404 eller 410: sidan finns inte, länken ska bytas
  spärrad  401, 403 eller 429: sajten släpper inte in skript, öppna i webbläsare
  osäker   5xx, tidsgräns eller nätfel: prova igen senare

Fem länkar som flaggades 2026-07-21 fungerade i en riktig webbläsare, därför
räknas en spärr inte som en död länk. Avslutar med kod 1 bara när något är dött.
"""
import json, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

EVENTS = Path(__file__).parent.parent / "src/data/events.json"
UNIONS = EVENTS.with_name("unions.json")
TODAY = EVENTS.with_name("today.json")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; tidslinje-lankkontroll/1.0)", "Accept-Language": "sv"}
DEAD, BLOCKED, UNSURE, OK = "död", "spärrad", "osäker", "ok"


def verdict(status):
    """HTTP-status till utfall. `None` betyder att inget svar kom alls."""
    if status in (404, 410):
        return DEAD
    if status in (401, 403, 429):
        return BLOCKED
    if status is None or status >= 400:
        return UNSURE
    return OK


def targets(events, unions=(), today=()):
    """(id, vad länken är, url) för varje länk, bildkälla, förbundskälla och lag."""
    out = []
    for ev in events:
        out += [(ev["id"], link["type"], link["url"]) for link in ev.get("links", [])]
        if ev.get("imageCredit", {}).get("source"):
            out.append((ev["id"], "bildkälla", ev["imageCredit"]["source"]))
    for union in unions:
        out += [(union["id"], "förbund", source["url"]) for source in union["sources"]]
    out += [(entry["events"][0], "lag", entry["url"]) for entry in today]
    return out


def ascii_url(url):
    """Å, ä och ö i en adress procentkodas, annars vägrar urllib skicka den."""
    return urllib.parse.quote(url, safe=":/?#[]@!$&'()*+,;=%")


def fetch(url, retry=True):
    """Statuskoden för en GET, eller None med felet som text."""
    try:
        with urllib.request.urlopen(urllib.request.Request(ascii_url(url), headers=HEADERS), timeout=20) as res:
            return res.status, ""
    except urllib.error.HTTPError as err:
        # 429 är "för många frågor just nu": vänta och fråga en gång till.
        if err.code == 429 and retry:
            time.sleep(10)
            return fetch(url, retry=False)
        return err.code, ""
    except Exception as err:  # tidsgräns, DNS, TLS: allt som inte är ett svar
        return None, type(err).__name__


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    todo = targets(*(json.loads(path.read_text("utf-8")) for path in (EVENTS, UNIONS, TODAY)))
    # ponytail: fyra trådar utan paus per värd. Börjar Wikimedia svara 429 på
    # bildkällorna: sänk till en tråd, de är hälften av alla adresser.
    with ThreadPoolExecutor(4) as pool:
        results = list(pool.map(lambda t: fetch(t[2]), todo))
    count = {DEAD: 0, BLOCKED: 0, UNSURE: 0, OK: 0}
    for (event_id, kind, url), (status, error) in zip(todo, results):
        v = verdict(status)
        count[v] += 1
        if v != OK:
            print(f"{v:8} {status or error:<5} {event_id} ({kind}) {url}")
    print(f"{len(todo)} adresser: {count[OK]} ok, {count[DEAD]} döda, "
          f"{count[BLOCKED]} spärrade för skript, {count[UNSURE]} osäkra")
    sys.exit(1 if count[DEAD] else 0)


if __name__ == "__main__":
    main()
