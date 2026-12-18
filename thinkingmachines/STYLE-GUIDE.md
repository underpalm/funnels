# Style Guide – "Editorial Research" Stil

> **Für die KI:** Diese Datei beschreibt einen Webseiten-Stil vollständig. Wenn du eine neue Seite in diesem Stil bauen sollst:
> 1. Binde `/style/tokens.css` ein (enthält alle Variablen, Schriften und Komponenten aus dieser Datei) und `/style/edge-dots.js` für die Punkte-Animation.
> 2. Nimm `/style/template.html` als Startpunkt und kopiere die Struktur. Dort ist **jede** Komponente einmal vorgeführt.
> 3. Halte dich an die **Regeln** (Abschnitt 1) und die **Verbote** (Abschnitt 10). Erfinde keine neuen Farben, Schatten oder Schriftgrößen.
> 4. Logo ist immer `/images/new-logo.png` (Spiral-Punktlogo), nie Text.

---

## 1. Die Kernidee in 8 Regeln

1. **Weiß, ruhig, typografisch.** Hintergrund reines Weiß, Text fast schwarz (`#282828`). Die Seite wirkt wie ein gedrucktes Forschungspapier, nicht wie eine Marketing-Seite.
2. **Zwei Schriftwelten:** *Serif* (Iowan Old Style) für Lesetext und Überschriften im Artikel. *Sans* (GT America) für alles Funktionale: Navigation, Buttons, Datum, Bildunterschriften, Inhaltsverzeichnis, Tabellen.
3. **Eine schmale Lesespalte:** Fließtext max. **660 px** breit, zentriert. Bilder/Videos dürfen breiter sein (bis ~960 px).
4. **Fast keine Farbe.** Graustufen tragen die Seite. Markenfarben (Abschnitt 2.2) nur in Diagrammen, Grafiken und Hervorhebungen – nie als Flächen oder Buttonfarbe.
5. **Keine Schatten, keine Rahmen-Boxen, keine Gradients-Flächen.** Struktur entsteht durch Weißraum und Typografie.
6. **Runde Formen nur an zwei Stellen:** Buttons = Pille (`border-radius: 100px`), Medien (Video/Bild-Cover) = `12px`.
7. **Überschriften sind zurückhaltend:** Seitentitel 30 px, H2 ~23 px, H3 kursiv. Keine riesigen Hero-Headlines.
8. **Dezente Bewegung:** Elemente blenden beim Scrollen weich ein; Buttons haben einen leichten Feder-Effekt. Nichts blinkt oder springt.
9. **Signatur: animierte Punkte an den Rändern.** Jede Seite hat das Punkteraster (`<canvas class="edge-dots">` + `edge-dots.js`). Siehe 5.9.

---

## 2. Farben

### 2.1 Basis (UI und Text) – das wird zu 95 % genutzt

| Token | Wert | Verwendung |
|---|---|---|
| `--bg` | `#FFFFFF` | Seitenhintergrund |
| `--bg-subtle` | `#F3F3F2` | Code-Blöcke, ruhige Flächen, Hover-Hintergrund |
| `--fg` | `#282828` | Haupttext, Überschriften |
| `--fg1` | `#3C3836` | Navigation |
| `--fg2` | `#504945` | Zweitrangiger Text, Zitate, Link-Hover |
| `--fg3` | `#6B6866` | Bildunterschriften, Datum, Metadaten |
| `--fg4` | `#676767` | Gedämpfte Elemente, Icons |
| `--fg5` | `#969696` | Sehr gedämpft, Trennlinien-Akzent |
| `--hover-bg` | `rgba(128,128,128,.12)` | Hover-Fläche für Zeilen/Listen |
| Button-Fläche | `linear-gradient(#F3F2F2 0%, #E6E6E6 87.5%)` | Nur Primär-Button |

### 2.2 Akzentfarben – nur für Diagramme, Grafiken, Marker

| Token | Wert |
|---|---|
| `--brand-cobalt` | `#0155BF` |
| `--brand-azure` | `#0387E7` |
| `--brand-emerald` | `#0E9972` |
| `--brand-lime` | `#9CC355` |
| `--brand-yellow` | `#FFCE52` |
| `--brand-amber` | `#F7A224` |
| `--brand-red` | `#EF402C` |
| `--brand-fuchsia` | `#E23DA6` |
| `--brand-purple` | `#6457C8` |

Textmarker (Hervorhebung im Text): `--mark-bg: color-mix(in srgb, #FFCE52 28%, transparent)`.

Reihenfolge in Diagrammen: cobalt → emerald → amber → fuchsia → purple → lime. Hervorgehobene Serie (z. B. "unser Modell") in **cobalt**, Vergleichswerte in Grau (`#969696`).

In **Tabellen** werden beste Werte dagegen **gelb** markiert: `--mark-bg-strong` (Gelb 75 %) für den besten, `--mark-bg` (Gelb 28 %) für den zweitbesten Wert.

---

## 3. Typografie

### 3.1 Schriften

| Rolle | Schrift | Fallback | Datei |
|---|---|---|---|
| Serif (Lesetext, Titel) | **Iowan Old Style BT** (nur 400 und 700 vorhanden; 600 nutzt die 700-Datei) | Georgia, serif | `/fonts/iowan-old-style/` |
| Sans (UI) | **GT America** Standard, immer mit `font-feature-settings: "ss03"` | -apple-system, "Segoe UI", Roboto, Arial | `/fonts/gt-america/` |
| Mono (Code) | **GT America Mono** | ui-monospace, Menlo, Consolas | `/fonts/gt-america-mono/` |
| Logo-Text (falls nötig) | Chakra Petch 500, `letter-spacing: 1.7px`, Großbuchstaben | sans-serif | `/fonts/chakra-petch/` |

> Hinweis: GT America und Iowan Old Style sind kommerzielle Schriften. Für eine öffentliche Seite brauchst du eine Lizenz. Freie Ersatzschriften mit ähnlicher Wirkung: **Source Serif 4** oder **Newsreader** (statt Iowan), **Inter** (statt GT America), **JetBrains Mono** (statt GT America Mono).

**Wichtig für den Titel-Look:** Kein `-webkit-font-smoothing: antialiased` setzen (Browser-Standard lassen), sonst wirkt der Serif-Titel zu dünn. Zahlen im Serif: `font-variant-numeric: proportional-nums lining-nums`.

### 3.2 Schriftgrößen-Skala

| Element | Schrift | Größe | Gewicht | Zeilenhöhe | Extra |
|---|---|---|---|---|---|
| Fließtext | Serif | **17px** | 400 | 1.6 | `text-wrap: pretty` |
| Seitentitel (H1) | Serif | **1.875rem (30px)** | 600 | 1.4 | zentriert, max-width 600px, `text-wrap: balance`, Farbe `--fg`, margin-top 1.5rem |
| H2 | Serif | **1.45rem (~23px)** | 600 | 1.4 | margin-top 3.1rem, margin-bottom 1.2rem |
| H3 | Serif | **1.35rem (~21.6px)** | 400 | 1.4 | **kursiv** |
| H4 | Serif | 17px | 600 | 1.6 | |
| Display-Titel (Landingpages) | Serif | `clamp(2rem, 3.6vw, 2.75rem)` | 400 | 1.14 | |
| Datum / Metadaten | Sans | 15px | 400 | 17px | Farbe `--fg3`, zentriert unter Titel |
| Navigation | Sans | 15px | 400 | – | `letter-spacing: -.01em`, Farbe `--fg1` |
| Button-Text | Sans | 15px | 400 | 1 | |
| Bildunterschrift | Sans | 13px | 400 | 1.4 | Farbe `--fg3`, "Figure 1: " in 500 |
| Diagramm-Titel | Sans | 16px | 500 | 1.4 | Untertitel 13px `--fg3` |
| Fußnoten/Hinweise | Sans | 12px | 400 | 1.5 | Farbe `--fg2` |
| Inhaltsverzeichnis | Sans | 13px | 400 | 1.4 | Farbe `--fg2`, aktiver Eintrag `--fg` |
| Kleintext | Sans | 14px (.875rem) | 400 | 1.5 | |
| Meta-Kleintext | Sans | 13px (.8125rem) | 400 | 1.5 | |
| Code | Mono | 14px | 400 | 1.5 | Hintergrund `--bg-subtle` |

**Fett** im Fließtext = 600. In Sans-Texten = 500 (nie 700).

### 3.3 Links im Text
- Gleiche Farbe wie Text, **unterstrichen** mit blasser Linie: `text-decoration-color: color-mix(in srgb, #676767 30%, transparent)`
- Hover: Farbe `--fg2`, Linie etwas dunkler. Übergang `.3s ease-in-out`.
- Keine blauen Links.

---

## 4. Layout und Abstände

| Token | Wert |
|---|---|
| Lesespalte | `660px` (+ 1.3rem Innenabstand je Seite) |
| Seiten-Container | `950px` (ab 1200px: 970, ab 1400px: 990, ab 1600px: 1010, ab 1800px: 1030) |
| Medien-Breite (Cover-Video) | bis ~960px, `border-radius: 12px` |
| Header-Höhe | 50px mobil / 54px Desktop |
| Abstand-Skala | `4 / 8 / 12 / 16 / 24 / 32 px` (`--space-1` … `--space-6`) |
| Absatzabstand | `margin-bottom: 1.45rem` |
| Abstand vor H2 | `3.1rem` |

### Artikel-Raster (Desktop ≥ 1024px)
```
| Inhaltsverzeichnis (210px, sticky, rechtsbündig) | 34px | Lesespalte 660px | freie Spalte |
```
CSS: `grid-template-columns: minmax(0,1fr) minmax(0,660px) minmax(0,1fr);` Das Inhaltsverzeichnis sitzt in Spalte 1, klebt (`position: sticky; top: header + 2rem`). Unter 1024px wird es ausgeblendet.

### Seitenaufbau (Artikel)
1. Header (fixiert, weiß, ohne Linie)
2. Titel (zentriert) → Datum
3. Cover-Medium (Video/Bild, 12px Radius, ~2rem Abstand)
4. Button-Gruppe (zentriert, Primär + Plain)
5. Inhaltsverzeichnis links + Lesespalte
6. Seitenende: Buttons, Hinweis, Fußnoten, Artikel-Navigation (5.14)
7. Footer mit 5 Spalten (5.15)

Dazu immer: Punkte-Animation an den Rändern (5.9).

---

## 5. Komponenten

### 5.1 Header
- `position: fixed`, Höhe 54px, Hintergrund weiß, **keine** Unterkante/Schatten.
- Links: Logo `/images/new-logo.png`, Höhe 32px.
- Rechts: Navigation, Sans 15px, Abstand 1.75rem. Hover = feine Unterstreichung (20 % Deckkraft).
- Beim Runterscrollen verschwindet der Header nach oben (`transform: translateY(-100%)`, `.22s cubic-bezier(.22,1,.36,1)`), beim Hochscrollen kommt er zurück.
- Mobil: Hamburger-Menü (3 Striche), Vollbild-Overlay mit großen Sans-Links (1.25rem).

### 5.2 Buttons
Alle Buttons: Pille, `min-height: 40px`, `padding: 0 18px`, Sans 15px/400, kein Rahmen, kein Schatten.

| Variante | Aussehen |
|---|---|
| **Primary** | Hintergrund `linear-gradient(#F3F2F2, #E6E6E6 87.5%)`, Text `#000`. Hover: 4 % dunkler (Overlay `rgba(0,0,0,.04)`), Active: 8 %. |
| **Plain** | Transparent, Text `--fg`. Hover: `rgba(0,0,0,.05)`, Active: `rgba(0,0,0,.08)`. |

- Button-Gruppen: zentriert, Abstand `8px 32px`.
- Kein farbiger (blauer/grüner) Button. Keine Großbuchstaben.
- **Keine Pfeile oder Chevrons in Buttons** (auch wenn die Originalseite welche hat).

### 5.3 Cover-Video / Medien
- `border-radius: 12px; overflow: hidden; background: #000;`
- Play-Button: runder, halbtransparenter dunkler Kreis (~64px) mit weißem Dreieck, mittig.
- Bilder im Artikel: volle Spaltenbreite, kein Radius oder 12px, kein Schatten.
- Bildunterschrift darunter (13px Abstand): "**Figure 1:** Text …" in Sans 13px, `--fg3`.

### 5.4 Inhaltsverzeichnis (links, sticky)
- Sans 13px, Farbe `--fg2`, Einträge `margin-bottom: .7rem`, keine Aufzählungszeichen.
- Aktiver Abschnitt: Text `--fg` + kleiner schwarzer Punkt (4px) links, der beim Scrollen weich zum aktiven Eintrag wandert (`.28s cubic-bezier(.22,1,.36,1)`).
- Unterpunkte eingerückt.

### 5.5 Zitate
- Linie links 2px, Farbe `color-mix(in srgb, #676767 35%, white)`, Text `--fg2`, nicht kursiv, `padding-left: 1.25rem`.

### 5.6 Code
- Hintergrund `#F3F3F2`, Mono 14px, Radius 6px, Padding 1rem. Inline-Code: gleicher Hintergrund, Padding `.1em .3em`.

### 5.7 Tabellen (Benchmarks)
- Breiter als die Textspalte (`.wide`, bis 960px), horizontal scrollbar, erste Spalte klebt links (sticky) mit feiner Linie rechts.
- Sans 13px, Zeilenhöhe 2.75rem, Werte zentriert, feine horizontale Linien (`--fg4` 12 %).
- Spaltenkopf: Name (500) + Untertitel (11px, `--fg3`).
- **Gruppenzeilen** ("Kategorie A") mit grauem Hintergrund `color-mix(--fg4 8%, white)`, Name 500 + Untertitel 11px.
- **Bester Wert der Zeile:** Kästchen in `--mark-bg-strong` (Gelb 75 %), Schrift 500. **Zweitbester:** `--mark-bg` (Gelb 28 %). Radius 3px.
- Darunter eine Notiz in Sans 13px grau, beginnt mit fettem Stichwort.
- Zeilen-Hover: `color-mix(in srgb, #676767 3%, white)`.

### 5.8 Logos / Partner
- Monochrom grau (`--fg4`), Höhe ~20px, über dem zugehörigen Text.

### 5.9 Punkte-Animation an den Rändern (Pflicht, Signatur-Element)
Einbinden: `<canvas class="edge-dots" aria-hidden="true" data-depth="1" data-pace="1.6"></canvas>` direkt nach `<body>` und `<script src="/style/edge-dots.js" defer></script>` am Ende. `main` und Footer liegen mit `z-index: 1` darüber.

So verhält sie sich (alles in `edge-dots.js` umgesetzt):
- **Raster:** Punkte im 24px-Abstand, Canvas fixiert über das ganze Fenster.
- **Nur am Rand:** Punkte erscheinen nur in einem Streifen an den Fensterrändern. Die Breite des Streifens schwankt organisch (Rauschen) und verändert sich langsam.
- **Farbe/Größe:** Grauskala `#dadbdc → #c2c4c7 → #a3a6aa → #808388 → #5d6065 → #3c3e42`. Jeder Punkt folgt einem langsam fließenden Muster: hell = klein, dunkler = größer (Radius ca. 0,5–3,5px).
- **Weicht Inhalten aus:** Text, Header, Inhaltsverzeichnis, Buttons. Mit Abstand 60px; um Cover, Titel und Datum nur 24px.
- **Halo um das Cover-Video:** Am Rand des Covers entsteht ein weicher Punkte-Saum.
- **Maus:** Fährt die Maus über das Punktefeld, werden Punkte im Umkreis von 72px größer und dunkler.
- **Klick:** Ein Klick auf das Punktefeld (nicht auf Links/Buttons) schickt eine Welle durch die Punkte (0,3px/ms, 1,1s).
- **Scrollen:** Beim Runterscrollen verschwinden die Punkte nach und nach (jeder zu seinem eigenen Zeitpunkt). Nach ca. 70 % Fensterhöhe sind alle weg.
- **Mobil (<768px):** Punkte nur im Bereich zwischen Header und Cover.
- **prefers-reduced-motion:** ein statisches Bild ohne Bewegung.
- Einstellbar: `data-depth` (Breite des Rands, Standard 1), `data-pace` (Tempo, größer = langsamer, Standard 1.6).

### 5.10 Partner-Video
Video (12px Radius) → Partner-Logo darunter (20px hoch, auf Schwarz-Grau `filter: brightness(0) invert(.157)`, Abstand 20px oben) → Absatz mit fettem Einstieg ("**Wissen, wann man einsteigt:** …"). Auf Videos: Beschriftung links und rechts in Chakra Petch, weiß, Großbuchstaben, `letter-spacing: 1.7px`; Play-Kreis in der Mitte.

### 5.11 Tabs mit Galerie
Pillen-Tabs zentriert über einem Video: Sans 15px, Padding `.62rem .9rem`, Radius 999px, aktiv `color-mix(--fg 10%, white)`, Hover 7 %. Darunter das Video des aktiven Tabs mit Bildunterschrift. (Keine Pfeil-Knöpfe.)

### 5.12 Diagramme
- **Überschrift über dem Diagramm:** Titel Sans 16px/500, Untertitel Sans 13px `--fg3`.
- **Ablauf-Diagramm:** gestrichelter Rahmen (1px, `--fg4` 35 %), Radius 12px, Knoten als graue Kästchen (Radius 8px, `--bg-subtle`), Hauptknoten hellblau (`--brand-azure` 12 %). Darf breiter als die Textspalte sein (`.wide`).
- **Abspiel-Steuerung:** runde 32px-Knöpfe (`color-mix(--fg 10%, white)`) und eine Tempo-Pille ("0.25×"), rechts unter dem Diagramm.
- **Linien-/Punktdiagramm:** feine graue Hilfslinien, Achsen Sans 12px `--fg3`, eigene Werte Kobaltblau, Vergleiche Grau `--fg5`; die Linie zeichnet sich beim Hineinscrollen (0,9s).
- **Balken-Rangliste:** Zeilen abwechselnd `#F3F3F2` hinterlegt (Radius 4px), Spalten Name+Detail (40 %) | Balken (26px hoch) | Wert rechts (500). Eigener Eintrag Kobaltblau und halbfett, andere Grau. Balken wachsen nacheinander von links (je 35ms versetzt).

### 5.13 Fließtext-Extras
- **Fetter Einstieg:** Absätze beginnen oft mit einem fetten Stichwort mit Punkt ("**Architektur.** …").
- **Zusammenfassung:** ein ganzer Absatz kursiv.
- **Aufzählungen:** kleine eckige schwarze Punkte (5×5px).
- **Fußnoten-Marker:** hochgestellte Zahl in Serif, Farbe `--fg4`, ohne Unterstreichung.
- **Überschrift-Anker:** "#" links neben H2/H3, erscheint beim Hover.

### 5.14 Seitenende
Buttons wiederholen → Hinweis (Sans 12px `--fg2`) → nummerierte Fußnoten (Sans 12px) → "Rechtliches:"-Links → Artikel-Navigation ("zurück" links, "nach oben" mittig, Sans 13px) → Footer.

### 5.15 Footer
Feine Linie oben (1px, `--fg4` 10 %, max. 952px), 9rem Abstand zum Inhalt. 5 Spalten: graue Überschrift (Sans 13px `--fg4`), darunter Links (Sans 14px `--fg1`, Abstand .625rem). Ganz unten "Firmenname © Jahr" in Sans 13px grau. Mobil 2 Spalten.

### 5.16 Mobil-Menü
Hamburger (3 Striche) öffnet ein weißes Vollbild-Overlay mit großen Sans-Links (1.25rem), untereinander.

---

## 6. Bewegung

| Was | Wie |
|---|---|
| Standard-Übergang | `.2s–.3s ease-in-out` (Farbe, Deckkraft) |
| "Weich"-Kurve | `cubic-bezier(.22, 1, .36, 1)` (Header, TOC, Einblenden) |
| Einblenden beim Scrollen | `opacity 0 → 1` + `translateY(8px → 0)`, `.6s`, nur einmal |
| Button-Feder | `transform .45s cubic-bezier(.34, 1.56, .64, 1)` beim Klick leicht `scale(.97)` |
| Diagramme | Balken wachsen von links (`scaleX 0 → 1`, `.36s`, je 35ms versetzt), Linien zeichnen sich (`.9s`) |
| Punkte | siehe 5.9: fließendes Muster, Maus-Hover, Klick-Welle, Ausblenden beim Scrollen |

Immer `@media (prefers-reduced-motion: reduce)` beachten → Animationen aus.

---

## 7. Responsive

| Breite | Verhalten |
|---|---|
| < 768px | Header 50px, Hamburger-Menü, Lesespalte = volle Breite mit 1.3rem Rand, Titel 26px |
| 768–1023px | Desktop-Navigation sichtbar, kein Inhaltsverzeichnis |
| ≥ 1024px | Inhaltsverzeichnis links sichtbar |
| ≥ 1200px | Container wächst schrittweise (970 → 1030px) |

---

## 8. Ton und Text

- Sachlich, ruhig, wissenschaftlich, erste Person Plural ("wir").
- Überschriften in **Satzschreibung** ("See it in action", nicht "See It In Action").
- Keine Ausrufezeichen-Kaskaden, keine Emojis, keine Marketing-Superlative.
- Kurze Einleitung (2–3 Absätze), dann Abschnitte mit H2.

---

## 9. Schnell-Checkliste für neue Seiten

- [ ] `tokens.css` + `edge-dots.js` eingebunden, Canvas `.edge-dots` vorhanden, Logo `/images/new-logo.png`
- [ ] Weißer Hintergrund, Text `#282828`
- [ ] Serif für Inhalt, Sans für UI
- [ ] Lesespalte ≤ 660px
- [ ] Buttons als graue Pillen, ohne Pfeile
- [ ] Keine Schatten, keine farbigen Flächen, keine Karten mit Rahmen
- [ ] Bilder/Videos 12px Radius, Bildunterschrift Sans 13px grau
- [ ] Links grau unterstrichen, nicht blau
- [ ] Tabellen: beste Werte gelb, nicht blau
- [ ] Kein `-webkit-font-smoothing: antialiased`

## 10. Verboten

- Schatten (`box-shadow`) jeglicher Art
- Farbige Buttons, farbige Hintergrundflächen, Gradient-Hintergründe
- Pfeile/Chevrons in Buttons
- Fettgewicht 700+ in Sans
- Riesige Hero-Headlines (> 44px)
- Karten mit Rahmen und Schatten ("Card-UI")
- Blaue Standard-Links
- Mehr als eine Akzentfarbe pro UI-Element
