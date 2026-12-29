# CreatorFlow — Frontend (React + Vite + Tailwind CSS v4)

Influish-inspired homepage for **CreatorFlow**, built with `Plus Jakarta Sans`, electric violet/magenta/emerald accents, and live integration against the Express + MongoDB backend.

## Running Locally

```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

Vite proxies `/api` requests to `http://localhost:5000` by default (configurable via `VITE_API_BASE_URL`).

## Production Build

```bash
npm --prefix frontend run build
npm --prefix frontend run preview
```
