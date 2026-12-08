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

## Enquiries

The form prepares a message in the browser. Visitors send the message through
WhatsApp or email. The form needs no database or environment variables.
