# Modi Miracle Resort — website

Vite + React + TypeScript single-page site for Modi Miracle Resort, Jaipur.
Routing uses React Router's `BrowserRouter`, so the host must rewrite unknown
paths to `index.html` (`vercel.json` does this for Vercel).

## Scripts

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
```

## Expected Vercel settings

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Root directory   | repository root |
| Build command    | `npm run build` |
| Output directory | `dist`          |

`vercel.json` pins these values and adds the SPA rewrite, so direct requests to
`/gallery`, `/enquiry` and `/venues/banquet-hall` return the app shell instead
of `NOT_FOUND`.

## Environment variables (optional)

Set these in Vercel → Project → Settings → Environment Variables for both
**Production** and **Preview**. Copy `.env.example` for local development.

| Variable                 | Value                                                    |
| ------------------------ | -------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | `https://your-project-ref.supabase.co`                   |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable key (`sb_publishable_…`) or legacy anon key |

Vite inlines `VITE_*` variables at build time, so changing them requires a new
deployment.

The variables are optional: without them (or with an invalid URL/key) the site
still renders, and the enquiry form skips the database insert while keeping the
pre-filled WhatsApp and email fallbacks. The insert targets the `enquiries`
table with the columns `name`, `email`, `phone`, `event_type`, `event_date`,
`guests`, `message`.
