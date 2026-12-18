---
name: pablo-seite
description: Neue Seite im Pablo-Projekt bauen (Funnel-Seite wie Lead Magnet, Book a Call, Buy, Danke-Seite, Webinar usw.) oder eine Live-Seite von pablo.ai lokal klonen; außerdem den lokalen Server starten. Nutzen, wenn eine weitere Seite gebraucht wird, eine Seite angepasst werden soll oder die Seiten lokal angezeigt werden sollen.
---

# Pablo-Seiten bauen

Alle Seiten liegen in `/Users/musualu/Desktop/Pablo/pablo-launchpad-clone/`.
Jede Seite ist ein eigener Ordner mit einer `index.html` und ist dann unter `http://localhost:5180/<ordner>/` erreichbar.

## Was es schon gibt

| Ordner / Datei | Was es ist | Wie gebaut |
|---|---|---|
| `index.html` | Launchpad (pablo.ai/launchpad) | Statischer Snapshot der Live-Seite |
| `startseite/` | pablo.ai Startseite | Statischer Snapshot der Live-Seite |
| `lead-magnet/` | Funnel Schritt 1: Opt-in | Eigenes HTML mit `funnel.css` |
| `book-a-call/` | Funnel Schritt 2: Video + Kalender | Eigenes HTML mit `funnel.css` |
| `buy/` | Funnel Schritt 3: Verkaufsseite | Eigenes HTML mit `funnel.css` |
| `funnel-assets/funnel.css` | Gemeinsames Design aller Funnel-Seiten | – |
| `landing/assets/v3/` | JS/CSS der echten Pablo-App (nicht anfassen) | – |
| `app-original.html` | Rohes Original-HTML des Launchpads (Backup) | – |

Den Styleguide (Farben, Schrift, Komponenten, Texte) findest du in [styleguide.md](styleguide.md). **Vor jeder neuen Seite lesen.**

## 1. Server starten

Port 5173 und 5174 sind durch andere Prozesse belegt. Wir nutzen **5180**.

```bash
lsof -iTCP:5180 -sTCP:LISTEN   # läuft er schon? dann nichts tun
cd /Users/musualu/Desktop/Pablo && sed "s|os.path.expanduser('~/pablo-launchpad-clone')|'/Users/musualu/Desktop/Pablo/pablo-launchpad-clone'|" pablo-launchpad-serve.py | python3 - 5180
```

Den zweiten Befehl im Hintergrund laufen lassen (`run_in_background`). Seiten öffnen mit `open http://localhost:5180/<ordner>/`.
Fremde Server auf anderen Ports nicht beenden.

## 2. Neue Funnel-Seite bauen (Standardfall)

1. **Ordner anlegen** mit sprechendem, kleingeschriebenem Namen mit Bindestrich: `danke/`, `webinar/`, `upsell/`, `bewerbung/`.
2. **Vorlage kopieren**: Die ähnlichste bestehende Seite als Ausgangspunkt nehmen
   - Formular / Opt-in → `lead-magnet/index.html`
   - Video + Termin → `book-a-call/index.html`
   - Verkauf / Preis / FAQ → `buy/index.html`
3. **Nur Komponenten aus `funnel.css` verwenden** (siehe Styleguide). Neue Styles nur, wenn wirklich nötig, und dann in `funnel.css` ergänzen, nicht inline pro Seite, damit alle Seiten einheitlich bleiben.
4. **Funnel-Leiste aktualisieren**: Die `<nav class="funnel-nav">` unten steht in **jeder** Funnel-Seite. Neue Seite dort in **allen** Seiten ergänzen, aktive Seite bekommt `class="on"`.
5. **Weiterleitungen**: Formulare und Buttons verlinken auf den nächsten Funnel-Schritt (z. B. Lead Magnet → `/book-a-call/`).
6. **Prüfen** (siehe Abschnitt 4) und dann öffnen.

### Regeln

- **Keine fremden Marken**: Bei Vorlagen von anderen (Screenshots, Workshops, Wettbewerber) nur den **Aufbau** übernehmen, nie Name, Logo, Gesicht, Texte oder Zahlen. Stattdessen „DEIN BRAND“ und Platzhalter.
- **Keine erfundenen Zahlen oder Kundenstimmen**: Unbekannte Werte als Platzhalter in eckigen Klammern mit `<span class="ph">[…]</span>` markieren (`[€X]`, `[Name]`, `[Firma]`). Zitate als „Platzhalter für ein echtes Kundenzitat …“.
- **Keine Tracking-Skripte** (GTM, Facebook Pixel), keine echten Formular-Endpunkte, keine Zahlungsdaten. Formulare leiten lokal nur weiter.
- **Sprache**: Deutsch, Du-Form.
- Pfade immer absolut ab Wurzel: `/funnel-assets/funnel.css`, `/buy/`.

## 3. Live-Seite von pablo.ai klonen

Die Pablo-Seiten werden per JavaScript gerendert und brauchen ein Backend. Einfach das HTML herunterladen ergibt eine **leere Seite**. Darum so vorgehen:

```bash
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
S=/private/tmp/pablo-clone; mkdir -p $S
"$CH" --headless=new --disable-gpu --window-size=1440,1000 --virtual-time-budget=15000 --dump-dom https://pablo.ai/<pfad> > $S/live.html
```

Dann mit Python bereinigen und als `<ordner>/index.html` speichern:

```python
import re
h = open(f"{S}/live.html").read()
# nur das eigene Seiten-Skript (getElementById("pbl-lp")) behalten, App-Bundle + Tracking raus
h = re.sub(r'<script([^>]*)>(.*?)</script>', lambda m: m.group(0) if 'getElementById("pbl-lp")' in m.group(2) else '', h, flags=re.S)
h = re.sub(r'<link[^>]*rel="modulepreload"[^>]*>', '', h)
h = re.sub(r'<noscript>.*?</noscript>', '', h, flags=re.S)
h = h.replace('media="print" onload="this.media=\'all\'"', 'media="all"')
if not h.lstrip().lower().startswith('<!doctype'): h = '<!DOCTYPE html>\n' + h
open("<ordner>/index.html", "w").write(h)
```

Falls die Seite CSS aus `/landing/assets/v3/` lädt, das nicht lokal vorhanden ist: mit `curl -sfL https://pablo.ai/landing/assets/v3/<datei> -o landing/assets/v3/<datei>` nachladen.
Bilder und Schriften kommen weiter von CDNs. Ohne Internet fehlen sie, das ist so gewollt.

## 4. Prüfen

Die Chrome-Erweiterung ist oft nicht verbunden. Dann headless Screenshots machen und ansehen:

```bash
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,2600 --virtual-time-budget=4000 --screenshot=/private/tmp/<ordner>.png http://localhost:5180/<ordner>/
```

Den Screenshot mit dem Read-Tool öffnen und kontrollieren: Ist die Seite leer? Überlappt etwas? Stimmen Abstände und Farben mit den anderen Funnel-Seiten überein? Danach mit `open` im Browser öffnen.

Dem Nutzer am Ende sagen: Adresse der Seite, was drauf ist, welche Platzhalter noch ersetzt werden müssen (Texte, Video, Checkout-Link, Buchungstool).
