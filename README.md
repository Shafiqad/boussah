# BOUSSAH — The Art of a Kiss

> بوسة · Een natuurlijke lipgloss geïnspireerd door tijdloze schoonheidsrituelen uit het Midden-Oosten.

Een tweetalige (NL/AR) e-commerce website voor BOUSSAH — een handgegoten natuurlijke lipgloss met Arabische roots. Vier signature shades, gemaakt met Damasceense rozenolie, arganolie, dadelextract en honing.

## Stack

Pure HTML, CSS en vanilla JavaScript — geen build step. Werkt direct in elke browser.

## Lokaal draaien

```bash
python3 -m http.server 4321
# of
npx serve .
```

Open dan http://localhost:4321

## Pagina's

| Pagina | Beschrijving |
|---|---|
| `index.html` | Home met hero, verhaal, collectie en ingrediënten previews |
| `verhaal.html` | Het volledige merkverhaal |
| `collectie.html` | Volledige productcollectie met filters |
| `ingredienten.html` | Diepe ingrediënten breakdown |
| `producten/*.html` | Vier product detail pagina's met add-to-cart |

## Features

- 🌍 **Tweetalig** — NL/AR met automatische RTL voor Arabisch
- 🛒 **Persistent winkelmandje** — werkt over alle pagina's via localStorage
- 📱 **Volledig responsive** — mobile-first design
- ♿ **Toegankelijk** — focus states, aria-labels, semantic HTML
- 🎨 **Editorial luxury aesthetic** — Cormorant Garamond + Amiri + Inter
- 🌙 **Reduced motion** support

## Bestandsstructuur

```
boussah/
├── index.html
├── verhaal.html
├── collectie.html
├── ingredienten.html
├── producten/
│   ├── habibi-glow.html
│   ├── rose-mirage.html
│   ├── golden-dusk.html
│   └── midnight-boussah.html
└── assets/
    ├── css/styles.css
    ├── js/app.js
    └── (product foto's)
```
