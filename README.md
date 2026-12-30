# Abd elAzziz Benali — Portfolio

A Tom & Jerry-themed portfolio for [Abd elAzziz Benali](https://github.com/abdelazzizbenali), full-stack developer based in Djelfa, Algeria.

Built as a dependency-free static site: `index.html`, `styles.css`, `script.js`, and `assets/favicon.svg`.

## Highlights

- **Cartoon-first design**: hand-drawn SVG Tom & Jerry chase scene, halftone comic panels, film-strip ticker, starbursts, and hard ink shadows.
- **Interactive chase mini-game**: click **Catch Jerry!** (or Jerry himself) to dodge Tom's pan and collect cheese slices; progress is saved in `localStorage`.
- **Chaos mode**: a little mouse scurries away from your cursor and leaves cheese crumbs (toggleable in the header, disabled for reduced-motion users).
- **Trilingual with RTL**: full English / Français / العربية switcher that flips `dir="rtl"` — a nod to the Arabic-first, RTL-aware products in the portfolio.
- **Real project data**: HULIY, Tariki, Wasla, and VetCustomerManager, with links to live sites and repositories.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. No build step or install required.

## Deploy

Push to GitHub Pages, or upload the files to any static host (Apache, Netlify, Cloudflare Pages, run.place).
