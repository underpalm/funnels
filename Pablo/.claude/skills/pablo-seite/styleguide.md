# Styleguide – Pablo Funnel-Seiten

Quelle der Wahrheit ist `pablo-launchpad-clone/funnel-assets/funnel.css`. Diese Datei beschreibt, was es dort gibt und wann man es nutzt.

## Look & Feel

Dunkel, ruhig, hochwertig. Dunkler Hintergrund mit einem grünen Schimmer oben, viel Weißraum, zentrierte Inhalte, weiße Buttons als Hauptaktion. Orientiert an der pablo.ai-Startseite.

## Farben (CSS-Variablen)

| Variable | Wert | Verwendung |
|---|---|---|
| `--bg` | `#0b0d0c` | Seitenhintergrund |
| `--card` | `#151a17` | Karten, Formulare, Kalender |
| `--border` | `#26302a` | Rahmen, Trennlinien |
| `--text` | `#f5f7f6` | Haupttext, Überschriften |
| `--muted` | `#a3aca6` | Fließtext, Unterzeilen |
| `--dim` | `#6f7a73` | Kleingedrucktes, Logos |
| `--green` | `#05752e` | Pablo-Grün: Akzente, grüne Buttons, aktive Zustände |
| `--green-2` | `#0a9a3f` | Helleres Grün: Hover, Platzhalter, Häkchen |

Grün sparsam einsetzen: Akzent, nicht Fläche. Weiß bleibt die Farbe der wichtigsten Aktion.

## Schrift

- **Inter** (Google Fonts), Gewichte 400–800.
- `h1`: 30–48 px, 700, enge Laufweite. Eine pro Seite.
- `h2`: 24–36 px, 700. Eine pro Abschnitt.
- `h3`: 18 px, 600. In Karten.
- `.lead`: 17 px, `--muted`, max. 620 px breit. Direkt unter `h1`.
- `.small`: 13 px, `--dim`.
- Logo: `.logo`, Großbuchstaben, 800, weite Laufweite (`DEIN BRAND`).

## Layout

- `.wrap` = 760 px Inhaltsbreite (Standard), `.wrap-wide` = 1040 px (nur Header mit Button).
- `section` hat 72 px Abstand oben/unten.
- Inhalte meist zentriert (`.center`), Karten-Inhalt linksbündig.
- `.arc` vor einem Abschnitt = gebogene Lichtlinie als Trenner (wie im Funnel-Vorbild zwischen Schritt 1 und 2).

## Komponenten

| Klasse | Was | Typischer Einsatz |
|---|---|---|
| `.top` + `.logo` | Kopfzeile mit Logo zentriert; optional `.btn.cta-sm` rechts | Jede Seite |
| `.pill` / `.pill.dark` | Kleines Label über der Überschrift (weiß bzw. dunkel) | Zielgruppe, Bewertung |
| `.dot` | Leuchtender grüner Punkt | In `.pill` für „Live“, „Begrenzt“ |
| `.stars` | Gelbe Sterne | Bewertungs-Pill |
| `.step` | „**Schritt 1 von 2:** Video ansehen“ | Mehrstufige Seiten |
| `.video` + `.play` + `.cap` | 16:9-Videofeld mit Play-Button | Unter der Überschrift |
| `.btn` | Weißer runder Button (Hauptaktion) | CTA |
| `.btn.green` | Grüner Button | Kaufen / Bezahlen |
| `.btn.block` | Volle Breite | In Formularen, Preiskarte |
| `.stats` + `.stat` (`.num`, `.lbl`) | Kennzahlen nebeneinander mit Trennstrich | „Unsere Zahlen sprechen für sich“ |
| `.card` | Dunkle Karte mit Rahmen | Container |
| `.form.card` + `label` + `input` | Opt-in-Formular | Lead Magnet |
| `.logos` > `span` | Logo-Leiste (Platzhalter gestrichelt) | Social Proof |
| `.checks` > `li` | Liste mit grünen Häkchen | Nutzen, Leistungen |
| `.cal` | Kalender (Info / Monat / Uhrzeiten) + JS aus `book-a-call` | Termin buchen |
| `.grid3` + `.quote` + `.who` + `.avatar` | 3 Kundenstimmen | Testimonials |
| `.compare` (`.old`, `.new`) | Vorher/Nachher-Vergleich (hell vs. grün) | „Altes Modell vs. neues“ |
| `.price-card` + `.price` | Preisblock | Buy-Seite |
| `details` / `summary` | Aufklappbare FAQ | Buy-Seite |
| `footer` | Logo, rechtliche Links, Copyright | Jede Seite |
| `.funnel-nav` | Schwebende Leiste unten zum Wechseln der Seiten | Jede Funnel-Seite (nur Vorschau) |
| `.ph` | Grün markierter Platzhalter `[…]` | Alles, was der Nutzer noch ersetzen muss |

Mobil (unter 820 px) stapeln sich Kalender, Testimonials und Vergleich automatisch untereinander.

## Seitenaufbau (Muster)

1. Header (`.top`)
2. Hero: `.pill` → `h1` → `.lead` → `.video` → CTA
3. Social Proof: `.stats` oder `.logos`
4. Inhalt / Problem / Lösung / Ablauf
5. Aktion: Formular, Kalender oder Preis
6. Vertrauen: Testimonials, FAQ
7. `footer` + `.funnel-nav`

Eine Seite = ein Ziel = eine Hauptaktion. Die Aktion darf mehrfach vorkommen (oben, Mitte, unten), aber immer dieselbe.

## Texte

- Deutsch, Du-Form, kurz und direkt.
- Überschriften versprechen ein konkretes Ergebnis („Lass mich dein Business mit … skalieren“).
- Unterzeilen erklären in 1–2 Sätzen, für wen und warum.
- Keine erfundenen Zahlen, Logos oder Kundenstimmen. Immer `[Platzhalter]` mit `.ph`.
- Keine Inhalte, Namen oder Marken von Vorlagen anderer übernehmen.
