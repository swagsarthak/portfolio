# Sarthak Swain — Portfolio

A dark, terminal-inspired developer portfolio built with **React + TypeScript + Vite**.
Projects are pulled **live** from the GitHub API, so the work section stays current on its
own. Includes an accent-color switcher (auto-cycling hue or six fixed colors) that persists
as you move between pages.

## Tech

- React 18 + TypeScript
- Vite (build tooling / dev server)
- React Router (Home / Experience / Education / Projects)
- No backend — repos are fetched client-side from `api.github.com`

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build      # type-checks, then outputs static files to dist/
npm run preview    # serve the production build locally
```

## Deploy to GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Push this project to a GitHub repo (for a personal site, name it `swagsarthak.github.io`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The workflow builds the app and publishes it automatically.

The app uses `HashRouter`, so deep links work on GitHub Pages with no extra server config.
If you deploy to a **project** repo (e.g. `github.com/you/portfolio`) instead of a user site,
set `base: '/portfolio/'` in `vite.config.ts`.

## Customizing

- **Your details / experience / education / stack:** `src/data.ts`
- **GitHub username:** `USER` in `src/data.ts`
- **Theme (colors, fonts, spacing):** CSS variables at the top of `src/index.css`
- **Accent palette options:** `SWATCHES` in `src/components/layout.tsx`
