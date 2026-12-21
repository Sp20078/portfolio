# byteforge · Sp20078 — Portfolio

The personal portfolio of **byteforge** (`Sp20078`). It introduces me and shows all of my public GitHub repositories in detail.

Live site: **https://sp20078-portfolio.vercel.app**

## What it does

- Hero with a live particle network, rotating roles and an animated avatar ring
- About section with focus areas and direct contact links
- Infinite tech-stack marquee built from tools used in the projects
- All public projects, loaded live from the GitHub API: search, filter by language, sort by date, stars or name
- New public repos get a card and detail window automatically, with no data file edit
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
- `js/data-1.js` .. `js/data-4.js` — hand-written project details (tagline, overview, highlights, tags)
- `js/github.js` — loads public repos from `api.github.com` and merges them with the data files
- `js/ui.js`, `js/net.js` — reveal, tilt, typing, counters, menu, particles
- `js/work.js` — project grid, filters, search, sort, modal and live totals

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Notes

- On every visit the site calls the public GitHub API for the repositories of `Sp20078` (no key needed).
- Repos in the data files keep their longer text. Stars, license, update month and live link follow live GitHub data.
- Repos that are not in the data files get a card from their name, description, topics, language and license.
- If the GitHub API cannot be reached or hits its rate limit (60 calls per hour per IP), the built-in list still shows.
- Private repos are never shown.
- The project repositories were not changed. This site only links to and describes them.
- Hosted on Vercel, deployed from this repository.

## License

MIT
