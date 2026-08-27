# Query Parameters and Filtering — Threadbase

Kalvium assignment: React state → TanStack Query key → Axios params → Express `req.query`.

## Run

```bash
npm run setup
cp client/.env.development.example client/.env.development
npm run dev
```

Open http://localhost:5173

- Express API: http://localhost:3001
- Vite client: http://localhost:5173

## Verify

Open DevTools → Network.

Search for `react`. After the 300ms debounce, the request should look like:

`GET /api/threads?search=react&sort=newest`

Change Sort to Oldest and it should immediately request:

`GET /api/threads?search=react&sort=oldest`

## Git submission

```bash
git checkout -b feat/query-params
git add .
git commit -m "feat: wire search + sort state to query params"
git push origin feat/query-params
```

Create a Pull Request from `feat/query-params` to `main` on your own fork.
