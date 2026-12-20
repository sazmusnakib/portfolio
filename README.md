# Nazmus Sakib · Portfolio website

My personal website: M.Sc. AI student at FAU Erlangen-Nürnberg, working on the security of LLMs and AI agents.

- 8 full-screen slides (Home, About, Education, Experience, Research, Projects, Recommendations, Contact)
- Scroll, arrow keys or swipe: the next slide comes in from the right
- English and German (`/de`), with an English and a German CV
- Popups for the CV, contact, meeting booking (Cal.com), experience, project and recommendation details
- Everything loads once at the start, so moving between slides is instant
- Plain HTML, CSS and JavaScript. No framework, no build step, no cookies, no tracking

## Files

| File | What it is |
|---|---|
| `content.js` | **All text on the site**, English (`SITE.en`) and German (`SITE.de`), plus links |
| `index.html` | Page skeleton |
| `styles.css` | Design (colours, fonts, layout, mobile) |
| `main.js` | Slides, popups, language switch, loading |
| `assets/` | Photo, fonts, CVs (PDF + page images), ML report |
| `de/index.html` | Makes the `/de/` address open the German version |
| `netlify.toml` | Netlify settings (caching) |

## How to update

**Change text, add a project or a paper:** edit `content.js`. Each screen has its own block, in the same order as on the site. Change the English and the German block.

**Replace the CV:** put the new PDF in `assets/cv/` with the same name (`Nazmus_Sakib_CV.pdf` or `Nazmus_Sakib_Lebenslauf.pdf`), then make new page images:

```bash
pdftoppm -r 110 -jpeg -jpegopt quality=80 assets/cv/Nazmus_Sakib_CV.pdf assets/cv/en
pdftoppm -r 110 -jpeg -jpegopt quality=80 assets/cv/Nazmus_Sakib_Lebenslauf.pdf assets/cv/de
```

If the CV gets a third page, add it to `cvPages` in `content.js`.

**Turn on meeting booking:** set `cal` in `content.js` to your Cal.com link, e.g. `"nazmus-sakib/30min"`.

Every change pushed to `main` goes live on Netlify automatically in about a minute.

## Run locally

Any static server works, e.g.:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Works the same on GitHub Pages and Netlify.
