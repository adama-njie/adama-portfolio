# Adama Njie — Portfolio

Personal portfolio site for **Adama Njie**, Gambian energy policy researcher and doctoral
researcher at the Chair of Sustainability Economics, RWTH Aachen University.

**Live site:** https://adama-njie.github.io/adama-portfolio/

## What's here

A single-page static site — no build step, no dependencies, no framework.

```
index.html              the whole page
assets/styles.css       design system (light + dark theme via [data-theme])
assets/main.js          theme toggle, scroll reveals, count-up figures, active nav
assets/adama-njie-cv.pdf  downloadable CV
404.html                fallback for GitHub Pages
.nojekyll               tells GitHub Pages to serve files as-is
```

## Sections

| Section | Contents |
| --- | --- |
| Hero | Positioning statement, contact and CV buttons |
| At a glance | Headline research figures |
| What I do | Energy governance · computational policy analysis · open data |
| Projects | ECOWAS corpus, EU–Africa hydrogen, policy platform, MandiAI, Gambian National Assembly corpus, Bundestag/Bundesrat datasets, Gambia Elections 2026 |
| Experience | RWTH Aachen, Parliamentary Transparency project, **EU Election Observation Mission (The Gambia, 2026)**, Travelport, Gambia International Airlines |
| Publications | Zenodo datasets, submitted abstracts, presentations |
| About | Background, education, awards, memberships, languages, skills |
| Contact | Email, LinkedIn, GitHub, CV |

## Running it locally

No tooling needed — open `index.html` in a browser. Or serve it, which is closer to how
GitHub Pages behaves:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Updating content

Everything is plain HTML in `index.html`, in the order it appears on the page. Common edits:

- **Add a project** — copy an `<article class="card reveal">` block in the `#work` section.
- **Add a role** — copy an `<li class="tl-item reveal">` block in the `#experience` section.
  Newest first. The `is-highlight` class adds the small badge used on the EU EOM entry.
- **Add a publication** — copy an `<li>` inside `.pubs`.
- **Replace the CV** — overwrite `assets/adama-njie-cv.pdf` (keep the filename).
- **Change the colours** — the CSS custom properties at the top of `assets/styles.css`
  (`:root` for light, `[data-theme="dark"]` for dark).

After editing:

```bash
git add -A
git commit -m "Update portfolio content"
git push
```

GitHub Pages redeploys within a minute or two.

## Deployment

Served by GitHub Pages from the `main` branch, root directory. To enable or check it:
**Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.

To use a custom domain later, add a `CNAME` file containing the domain and point a `CNAME`
DNS record at `adama-njie.github.io`.

## Notes

- Accessible by default: skip link, visible focus rings, semantic landmarks,
  `prefers-reduced-motion` respected, and the page is fully readable with JavaScript disabled.
- A print stylesheet is included, so the page prints or saves to PDF cleanly.
- Fonts (Fraunces, Inter, JetBrains Mono) load from Google Fonts; the page falls back to
  system fonts if they are unavailable.

## Licence

Site code: MIT. Written content and CV: © Adama Njie, all rights reserved.
