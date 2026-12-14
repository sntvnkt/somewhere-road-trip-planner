# Somewhere – The Road Trip Planner

An independent concept demo, not affiliated with or endorsed by Tess Somewhere.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` then `npm start`. Run `npm run lint` to check the code.

No API keys are required. Photos load from Unsplash; the interface has colour fallbacks if they cannot load. Trip and favourite data are stored only in the current browser's localStorage. The regional map is an illustration, not navigation; driving estimates are illustrative. Verify venue details and travel conditions before visiting.

Destination content lives in `lib/data.ts`; itinerary generation lives in `lib/planner.ts`. Premium is a concept preview only, with no checkout or payment integration.

## GitHub Pages

The included workflow exports a static site and deploys pushes to `main`. In the repository's **Settings → Pages**, set the source to **GitHub Actions**. The workflow supplies the repository name as the base path for a project site. If using a `username.github.io` repository instead, set `NEXT_PUBLIC_BASE_PATH` to an empty string in the workflow. The app uses hash navigation so deep links work on static hosting.
