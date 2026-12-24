# kinquiria-web

Landing page for **Kinquiria** — a complete, generic, open-source research environment built around a portable provenance ledger: discovery, library, reading, notebooks, analysis, bibliometrics, maps, notes, traceable manuscripts and an agent over the same records.

- Live: <https://kinquiria.vercel.app>
- Source project: <https://github.com/efirvida/kinquiria>

## Stack

Static HTML, CSS and JavaScript. No build step, no dependencies.

| File | Purpose |
| --- | --- |
| `index.html` | Page content and inline SVG icons |
| `styles.css` | Brand tokens from `gentle-science/design/kinquiria-brand`, layout, light/dark themes |
| `main.js` | Theme toggle (localStorage + system preference) and mobile navigation |
| `assets/` | Logos, app icons, screenshots, favicon and Open Graph image |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Crawler and answer-engine discovery files |

## Preview locally

```sh
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

## Deploy

The repository is a static Vercel project (framework preset: Other, no build command, output directory `.`).

```sh
vercel --prod
```

A push to `main` also deploys once the Vercel project is connected to this GitHub repository.

## SEO

- On-page metadata, structured data (`SoftwareApplication`, `FAQPage`) and canonical URL live in `index.html`.
- `robots.txt`, `sitemap.xml` and `llms.txt` help crawlers and answer engines discover the site.
- Submit `https://kinquiria.vercel.app/sitemap.xml` in Google Search Console after connecting the domain.

## Content and assets

- Copy and claims come from the [Kinquiria README](https://github.com/efirvida/kinquiria#readme).
- Logos and icons come from `gentle-science/design/kinquiria-brand`.
- Screenshots are the UI mockups/sample data used by the Kinquiria UI tests.
- Fonts: IBM Plex Sans, Serif and Mono via Google Fonts.
- License: MIT, same as Kinquiria.
