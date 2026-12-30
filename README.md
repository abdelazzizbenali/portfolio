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

The site ships as a tiny nginx container — no build step, ~10 MB image.

### Fly.io

`Dockerfile`, `nginx.conf`, `nginx/security-headers.conf`, and `fly.toml` are ready to go:

```bash
fly launch          # pick a name when prompted (or: fly launch --name my-portfolio)
fly deploy          # builds the Dockerfile and ships it
```

`fly.toml` mirrors the Tariki setup: HTTP service on internal port 80, `force_https`, auto-stop/start machines, 256 MB shared-CPU VM (idle machines cost nothing). Change `app = 'portfolio'` to your preferred name, or set it during `fly launch`. For a custom domain: `fly certs add yourdomain.dev`.

Verify locally without Fly:

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio
```

### Anywhere else

Push to GitHub Pages, or upload `index.html`, `styles.css`, `script.js`, and `assets/` to any static host (Netlify, Cloudflare Pages, run.place).
