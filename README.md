# araf488.github.io

Personal portfolio of **Md. Arefin Hossain** — Senior Software Engineer (Java &amp; .NET), Dhaka, Bangladesh.

🔗 **Live:** https://araf488.github.io

## About the site

A hand-coded, dependency-free static site: one HTML page, one stylesheet, one script.
No build step, no framework, no npm install — GitHub Pages serves the files as-is.

**Features**

- Dark / light theme with system detection, a manual toggle, and no flash on load
- Responsive from 320px up, with a mobile menu
- Scroll-reveal animations and active-section nav highlighting
- Accessible: skip link, semantic landmarks, visible focus rings, `prefers-reduced-motion` support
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
