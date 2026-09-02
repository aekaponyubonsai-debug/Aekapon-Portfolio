# Aekapon Yubonsai — Portfolio

Personal portfolio site for a Junior UX/UI Designer & Creative Media Producer.
React + Vite, 3 main pages with routing (Home / Work / About) plus a dynamic
case-study page for each of the 20 projects.

Design direction follows the client's cyan/blue mockup, refined for polish.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build     # -> dist/
npm run preview
```

Uses HashRouter, so `dist/` drops onto any static host (GitHub Pages, Netlify,
Vercel, Cloudflare Pages) with zero server config.

## Adding images (200+ images — easy!)

Two folders, clearly separated. **Drop files in — no code edits.**

```
src/assets/
  covers/        cover image per project — file named after the project id
                 (dine.jpg, lostory.jpg, ...). Shown on Home + Works.
  works/<id>/    detail-page images for that project (any filenames).
                 First image = hero, the rest = gallery, sorted by name.
```

Route a detail image to a section by putting a keyword in its filename:
`hero`, `research` / `journey`, `solution` / `flow`. Everything else -> gallery.

Full walkthrough (Thai): see `IMAGES_GUIDE.md`.


## Structure

```
src/
  data/
    projects.js         # all 20 projects (content + section copy)
    about.js            # resume / about-page content
    images.js           # legacy manual image manifest (fallback)
    autoImages.js       # auto-discovery of covers/ + works/**
    resolveImages.js    # picks auto > manual > placeholder
    card_overrides.js   # optional local card thumbnails
  components/            # Nav, Footer, Pieces (cards, Figure, Gallery)
  pages/                # Home, Works, ProjectDetail, About, NotFound
  styles/global.css     # full design system
assets/covers/          # cover image per project (named <id>.jpg)
  assets/works/<id>/      # detail-page images per project
```

## Editing content

All copy lives in `src/data/`. Each project in `projects.js` drives its own
detail page automatically. To change the 4 featured works on Home, edit
`featuredIds` at the bottom of that file.
