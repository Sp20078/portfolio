# byteforge · Sp20078 — Portfolio

The personal portfolio of **byteforge** (`Sp20078`). It introduces me and shows all 20 of my public GitHub repositories in detail.

Live site: **https://sp20078-portfolio.vercel.app**

## What it does

- Hero with a live particle network, rotating roles and an animated avatar ring
- About section with focus areas and direct contact links
- Infinite tech-stack marquee built from tools used in the projects
- All 20 projects: search, filter by language, sort by date, stars or name
- Detail window for every project: full overview, highlights, tech, stars, license and links
- Contact section with a Copy email button
- Scroll progress, reveal animations, animated counters and 3D tilt cards

## Under the hood

- Plain HTML, CSS and JavaScript. No build step, no dependencies.
- `index.html` — page structure
- `css/base.css` — tokens, backdrop, navigation, buttons
- `css/hero.css` — hero layout and avatar
- `css/sections.css` — stats, about, stack marquee
- `css/work.css` — project controls and cards
- `css/modal.css` — detail window, contact, footer, responsive rules
- `js/data-1.js` .. `js/data-4.js` — project data, read from GitHub
- `js/ui.js`, `js/net.js` — reveal, tilt, typing, counters, menu, particles
- `js/work.js` — project grid, filters, search, sort and modal

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Notes

- Project data comes from the public repositories of `Sp20078` (December 2026).
- The project repositories were not changed. This site only links to and describes them.
- Hosted on Vercel, deployed from this repository.

## License

MIT
