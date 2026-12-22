# connorashman.com

Personal website of **Connor Ashman**, built with plain HTML, CSS and JavaScript (no build step) and served by GitHub Pages.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `about/` | About me: my story and a bit about me |
| `qualifications/` | Qualifications: summary, experience, education, skills |
| `projects/` | Projects hub. The GitHub list is pulled live and curated in `projects/projects.json` |
| `projects/grand-sabrage/` | The St. Regis Aspen Grand Sabrage project |
| `projects/highschool/` | High school projects, with the original site preserved in `original/` |
| `mentors/` | Military Mentors demo |
| `pickleball/` | Court Shuffle: mixes pickleball teams and courts for 2 to 50 players, with a round timer. Standalone, all code in `index.html` |
| `my_website/` | Redirects from the old URLs to their new pages |
| `assets/` | Shared styles (`site.css`), header/footer/menu (`site.js`) and icon |
| `404.html` | Page-not-found page |

## Editing

- **Menu, header or footer:** edit `assets/site.js` once and every page updates.
- **Colors and fonts:** the variables at the top of `assets/site.css`.
- **Projects list:** add titles, summaries, tags or live links in `projects/projects.json`.
- **New page:** copy any page's `<head>`, keep the `<script src="/assets/site.js">` line at the end of `<body>`.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```
