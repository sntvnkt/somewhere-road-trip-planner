# Somewhere – The Road Trip Planner

An independent concept demo, not affiliated with or endorsed by Tess Somewhere.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` then `npm start`. Run `npm run lint` to check the code.

No API keys are required. Photos load from Unsplash; the interface has colour fallbacks if they cannot load. Trip and favourite data are stored only in the current browser's localStorage. The interactive regional map is a schematic destination index: marker positions are illustrative and are not verified locations or navigation; driving estimates are illustrative. Verify venue details and travel conditions before visiting.

Destination content lives in `lib/data.ts`; itinerary generation lives in `lib/planner.ts`. Premium is a concept preview only, with no checkout or payment integration.

## GitHub Pages

The included workflow exports a static site and deploys pushes to `main`. In the repository's **Settings → Pages**, set the source to **GitHub Actions**. The workflow supplies the repository name as the base path for a project site. If using a `username.github.io` repository instead, set `NEXT_PUBLIC_BASE_PATH` to an empty string in the workflow. The app uses hash navigation so deep links work on static hosting.

Run `npm test` for itinerary data and add-to-trip checks. The detail panel can add a place to a chosen day of an active or saved trip; doing so saves that trip locally. The map uses no tiles or geographic coordinates and requires no API key.
