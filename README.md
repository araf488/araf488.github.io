# araf488.github.io

Personal portfolio of **Md. Arefin Hossain** — Senior Software Engineer (Java &amp; .NET), Dhaka, Bangladesh.

🔗 **Live:** https://araf488.github.io

## About the site

A hand-coded, dependency-free static site: one HTML page, one stylesheet, one script.
No build step, no framework, no npm install — GitHub Pages serves the files as-is.

**Design**

An editorial, ledger-style page written for engineering hiring managers: warm paper and ink,
one green accent, Newsreader for headings, IBM Plex Sans for text and IBM Plex Mono for dates
and figures. Dotted ledger leaders are the recurring motif, a nod to the money-path work the
page describes.

**Features**

- Light / dark theme that follows the system, with a manual toggle and no flash on load
- Live local time in Dhaka with the offset from the visitor's own clock, for scheduling calls
- One-click "copy email" with success and error feedback
- Kraak case study with a facts panel, current products as cards, earlier work as compact rows
- Responsive from 320px up, with a mobile menu (Escape closes it and returns focus)
- Accessible: skip link, landmarks, visible focus rings, 44px touch targets, WCAG AA contrast in both themes, `prefers-reduced-motion` support, content stays visible without JavaScript
- SEO ready: Open Graph tags, JSON-LD `Person` schema, sitemap and robots.txt
- Downloadable CV and a print stylesheet

## Structure

```
index.html              # the whole page
assets/
  css/style.css         # design tokens + all styling
  js/main.js            # theme, menu, scroll behaviour, reveals
  img/profile.jpg       # portrait
  cv/Md_Arefin_Hossain_CV.pdf
.nojekyll               # serve files verbatim, skip Jekyll processing
robots.txt, sitemap.xml
```

## Running locally

Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Updating content

| What to change | Where |
| --- | --- |
| Any text, experience, project | `index.html` — sections are commented and in page order |
| Colours, spacing, type | `assets/css/style.css` — the token block at the top of the file |
| Portrait | replace `assets/img/profile.jpg` |
| CV | replace `assets/cv/Md_Arefin_Hossain_CV.pdf` (keep the filename) |

Push to `main` and GitHub Pages redeploys within a minute or two.

## Deployment

GitHub Pages, from the `main` branch root — enable it under
**Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
