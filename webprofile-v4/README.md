# Mohamed Amine Guedria · Portfolio & CV

Personal website styled as a live computer-vision camera feed (detection boxes, tracking, crosshair), plus a printable CV, in **English, Deutsch, Français and العربية** (right-to-left).

- `index.html` – the portfolio (hero, focus areas, selected work, experience, education, research, skills, contact)
- `cv.html` – a printable A4 CV in the same 4 languages ("Print / save as PDF")

Built with Vite + TypeScript. No framework, no runtime dependencies.

## Edit your details

| What | Where |
|---|---|
| Email (button hidden while empty), photo, LinkedIn/GitHub links | `src/config.ts` |
| All text and translations | `src/content.ts` |
| Project feed graphics and hero silhouette | `src/art.ts` |
| Colours, fonts, layout | `src/style.css` (site), `src/cv.css` (CV) |

**Photo:** put e.g. `portrait.jpg` (4:5, about 960×1200) in `public/` and set `photo: 'portrait.jpg'` in `src/config.ts`. Without one, an "AG" monogram is shown.

The phone number, home address and date of birth from the Word CV are deliberately **not** on the site.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173/webprofile/
npm run build     # output in dist/
npm run preview
```

Language: `?lang=en|de|fr|ar` in the URL, else the visitor's last choice, else the browser language.

## Deploy to GitHub Pages

1. Copy this folder's contents to the root of the `webprofile` repository.
2. In the repository: **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` builds and publishes to `https://aminost.github.io/webprofile/`.

For a different repository name, change `base` in `vite.config.ts` (or build with `BASE=/your-repo/ npm run build`).
