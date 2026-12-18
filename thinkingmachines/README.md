# Thinking Machines Clone + Style Guide

Lokale Kopie des Artikels und eine daraus abgeleitete Style-Guideline.

## Starten
```
python3 -m http.server 5174 --directory ~/thinkingmachines-clone
```
- Artikel (mit eigenem Logo): http://localhost:5174/news/inkling-interaction/
- Beispielseite im Stil:      http://localhost:5174/style/template.html

## Inhalt
| Pfad | Was |
|---|---|
| `STYLE-GUIDE.md` | Style-Guideline für KI (Regeln, Farben, Schriften, Komponenten) |
| `style/tokens.css` | Fertiges CSS mit allen Tokens und Komponenten |
| `style/edge-dots.js` | Punkte-Animation an den Seitenrändern |
| `style/template.html` | Beispielseite mit allen Komponenten |
| `images/new-logo.png` | Eigenes Logo (Spirale, transparent) |
| `news/inkling-interaction/` | Kopierter Originalartikel |
| `fonts/`, `_astro/`, `assets/` | Schriften, Skripte, CSS des Originals |
| `tools/mirror.py` | Skript, mit dem die Seite heruntergeladen wurde |

Hinweis: GT America und Iowan Old Style sind kommerzielle Schriften – nur lokal nutzen oder Lizenz kaufen.
