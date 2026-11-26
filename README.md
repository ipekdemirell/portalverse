# Multiverse Explorer — Rick and Morty Wiki

SE 3355 Web Programming midterm project. A React + Vite + Tailwind CSS wiki powered by the public [Rick and Morty API](https://rickandmortyapi.com/).

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173/).

## Checks before submission

```bash
npm run check
npm run build
npm run preview
```

`npm run check` verifies the project structure, route declarations, shared API usage, and essential files. It does **not** replace browser testing or an actual production build.

### Browser test checklist

- Home: API totals load, portal navigation works, and floating planets are visible without blocking controls.
- Characters: search by name, filter by status/species, pagination, open a character and follow related links.
- Episodes: search/filter, pagination, open an episode and its cast.
- Locations: search/filter, pagination, open a location and residents.
- Open an invalid URL and confirm the 404 page.
- Check loading and error states (use DevTools Network → Offline for the error state).
- Test at phone (~375px), tablet (~768px), and desktop (~1440px) widths; check menu, overflow, readability, and animations.
- Confirm browser back/forward navigation and refresh on detail routes.

## Architecture

- `src/pages/` — Home, three list views, three detail views.
- `src/components/` — navbar, footer, portal navigation, radar, map, decorative planets.
- `src/services/api.js` — central API base URL and fetch helpers; individual pages own their loading/error UI.
- `src/App.jsx` — client-side routes and shared layout.

The UI uses live API responses rather than hard-coded content records. Some decorative labels and filter options are static UI configuration.

## Deployment / submission

Publish the site to a host that supports React SPA route fallbacks (e.g. Vercel), push the source to your own GitHub repository, and submit both URLs. Do not upload `node_modules` or `dist` to GitHub.

## Academic note

Understand and be able to explain your submitted code. Add citations/acknowledgments for any externally reused assets or code as required by your instructor.
