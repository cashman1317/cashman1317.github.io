# cashman.dev

Personal website of **Connor Ashman**, built with plain HTML, CSS and JavaScript (no build step) and served by GitHub Pages.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `about/` | About me: my story and a bit about me |
| `qualifications/` | Qualifications: summary, experience, education, skills |
| `projects/` | Projects hub. The GitHub list is pulled live and curated in `projects/projects.json` |
| `projects/grand-sabrage/` | The St. Regis Aspen Grand Sabrage project |
| `projects/building-security/` | Connor's security and fire safety work at The St. Regis Aspen |
| `mentors/` | Military Mentors demo |
| `pickleball/` | Court Shuffle: mixes pickleball teams and courts for 2 to 50 players, with a round timer. Standalone, all code in `index.html` |
| `my_website/` | Redirects from the old URLs to their new pages |
| `assets/` | Shared styles (`site.css`), header/footer/menu (`site.js`) and icon |
| `assets/3d/` | The 3D scenes: `gears.js` (home), `sabrage.js` (Grand Sabrage), `building.js` (Building Security), and `stage.js`, which they share |
| `404.html` | Page-not-found page |
| `sitemap.xml`, `robots.txt` | Help search engines find every page |

## Editing

Most changes don't need code: use **Edit website** at private.cashman.dev/admin/, which commits to this repository.

- `assets/theme.css` and `assets/settings.js` are written by that page. Change them there, not by hand.
- `data-edit="…"` marks text the page can change, and `data-show="…"` marks a part it can hide or copy. Keep each value unique within its file,
  and keep them when editing HTML. New HTML becomes editable by adding them.
- Hidden parts are still in this public repository and in the page's source. Anything truly private belongs behind the login.

- **Menu, header or footer:** edit `assets/site.js` once and every page updates.
- **Colors and fonts:** the variables at the top of `assets/site.css` (dark theme), and the `[data-theme="light"]` block for light mode.
- **Link preview image:** `assets/og-image.png` (1200×630) is what LinkedIn, iMessage and others show when the site is shared.
- **New page:** also add it to `sitemap.xml`.
- **Projects list:** add titles, summaries, tags or live links in `projects/projects.json`.
- **New page:** copy any page's `<head>`, keep the `<script src="/assets/site.js">` line at the end of `<body>`.

- **3D scenes:** `<figure class="scene" data-scene="gears">` loads `assets/3d/gears.js`. They take their colors from the site's theme, load after the rest
  of the page, stop when off screen, hold still for visitors who ask for less motion, and close up where 3D can't run.
  Hide one or change its caption in Edit website.
- **`assets/3d/vendor/three.module.min.js`** is three.js 0.188.0 cut down to the parts the scenes use. If a scene needs another `THREE.Something`, rebuild it:
  make `entry.js` with `export { every, name, used } from "three";` and run
  `npx esbuild entry.js --bundle --minify --format=esm --legal-comments=inline --outfile=three.module.min.js`.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
