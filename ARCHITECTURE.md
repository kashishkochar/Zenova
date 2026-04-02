# Zenova — Codebase Architecture

## Overview

Zenova is a **monorepo** with two workspaces managed by npm:

```
TTT/
├── frontend/   ← Next.js 15 (App Router, SSG)
├── bff/        ← Express.js Backend-for-Frontend (port 5000)
└── package.json ← monorepo root (npm workspaces + concurrently)
```

Running `npm run dev` at the root starts **both** simultaneously via `concurrently`.

---

## Why This Structure?

The original site was a Vite + React SPA — search engines received an empty HTML shell, hurting SEO. The rewrite introduced:

- **Next.js SSG** → pages are pre-rendered to HTML at build time, so crawlers get real content
- **Express BFF** → keeps secrets (WhatsApp API keys, future credentials) server-side, never in the browser

---

## Frontend (`frontend/`)

**Stack:** Next.js 15, App Router, React, Zustand, plain CSS

### Routing — `app/`

Each folder is a URL route. Every page file is a **Server Component** (static by default).

```
app/
├── layout.jsx          ← root layout: imports all CSS, wraps Navbar + Footer
├── page.jsx            ← / (homepage)
├── about/page.jsx      ← /about
├── services/page.jsx   ← /services
├── testimonials/page.jsx ← /testimonials
├── contact/page.jsx    ← /contact
└── globals.css         ← design system: CSS variables, typography, shared utilities
```

All pages are **statically generated** (○) at build time — no server needed to serve them in production.

### Components — `components/`

| File | Type | Purpose |
|------|------|---------|
| `Navbar.jsx` | Client | Fixed nav, scroll detection, mobile burger menu, active link |
| `Footer.jsx` | Server | Static footer links and contact info |
| `HomeClient.jsx` | Client | Entire homepage — region selector, stats, subjects, CTA etc. |
| `ContactForm.jsx` | Client | Form with validation, submits to `/api/contact` |
| `ThemeProvider.jsx` | Client | Syncs Zustand theme state → `<html data-theme="">` attribute |
| `ThemeToggle.jsx` | Client | Dark/light toggle button |
| `Providers.jsx` | Client | Wraps the tree with React Query + Zustand providers |

> **Why are some pages Server Components but HomeClient is a Client Component?**
> The homepage needs interactivity (region selector state, conditional rendering). Next.js requires the `'use client'` directive for any component using hooks or browser APIs.

### State Management — `store/`

Zustand is used for two lightweight global stores:

```
store/
├── useRegionStore.js   ← region: null | 'india' | 'australia'
└── useThemeStore.js    ← theme: 'light' | 'dark' (persisted to localStorage)
```

The theme is also persisted to `localStorage` and restored before React hydrates (anti-flash script in `layout.jsx`) to prevent a white flicker on page load.

### API Layer — `api/` + `config/` + `hooks/`

```
config/api.js           ← central map of endpoint paths
api/client.js           ← shared fetch wrapper
api/contact.js          ← POST /api/contact
api/booking.js          ← POST /api/booking (stub)
hooks/useContact.js     ← React Query mutation for contact form
hooks/useBookingSlots.js ← React Query query for available slots (stub)
```

The frontend never calls the BFF URL directly. It calls `/api/*` — Next.js rewrites these to the BFF internally (see below).

### CSS Strategy — `styles/` + `globals.css`

All CSS is **plain CSS** (no Tailwind, no CSS Modules). It is all imported in `layout.jsx` which makes it globally available.

```
app/globals.css         ← design tokens (CSS variables), typography, buttons, cards, utilities
styles/
├── Navbar.css
├── Home.css
├── About.css
├── Services.css
├── Testimonials.css
├── Contact.css
└── Footer.css
```

**Design tokens** (defined in `:root`, overridden in `[data-theme="dark"]`):

| Variable | Purpose |
|----------|---------|
| `--font-heading` | Plus Jakarta Sans — all h1–h5 |
| `--font-serif` | Playfair Display — decorative quotes |
| `--font-sans` | Inter — body text |
| `--ink` / `--paper` | Primary foreground / background (inverts in dark mode) |
| `--ink-muted`, `--ink-faint`, `--ink-ghost` | Muted text hierarchy |

### SEO — `public/`

```
public/
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

Each page exports a `generateMetadata()` function (Next.js native) for `<title>` and Open Graph tags. JSON-LD structured data (`EducationalOrganization` schema) is injected in `layout.jsx`.

### `next.config.mjs` — The API Proxy

```js
rewrites: [{ source: '/api/:path*', destination: 'http://localhost:5000/api/:path*' }]
```

This is the glue between frontend and BFF. The browser makes a request to `/api/contact` → Next.js forwards it to `http://localhost:5000/api/contact` → BFF handles it. The BFF URL is never exposed to the client.

---

## BFF — Backend-for-Frontend (`bff/`)

**Stack:** Node.js, Express, helmet, morgan, cors

```
bff/
├── server.js           ← entry point: creates HTTP server, binds port
└── src/
    ├── app.js          ← Express app setup (middleware, routes, error handler)
    ├── config/
    │   └── endpoints.js
    ├── middleware/
    │   └── errorHandler.js  ← global error handler
    └── routes/
        ├── index.js         ← mounts contact + booking routers
        ├── contact.js       ← POST /api/contact → WhatsApp via CallMeBot
        └── booking.js       ← POST /api/booking, GET /api/booking/slots (stubs)
```

### Contact Flow (end-to-end)

```
User fills form
  → ContactForm.jsx (client)
  → POST /api/contact  (relative URL)
  → Next.js rewrite
  → Express POST /api/contact
  → contact.js validates name + phone
  → notifyViaWhatsApp() calls CallMeBot API
  → WhatsApp message sent to Nisha's phone
  → 200 { success: true } back to form
```

### Security

- `helmet` sets secure HTTP headers
- `cors` whitelists only `FRONTEND_URL` (set in `.env/bff.env`)
- All secrets (`CALLMEBOT_PHONE`, `CALLMEBOT_APIKEY`) live in `bff/.env` — never sent to the browser

---

## Data Flow Diagram

```
Browser
  │
  ├─ Static HTML/CSS/JS ──── served by Next.js (pre-built SSG)
  │
  └─ POST /api/contact ────► Next.js rewrite ────► Express BFF
                                                       │
                                              validates + calls
                                                       │
                                              CallMeBot API ──► WhatsApp (Nisha)
```

---

## Environment Variables

| File | Variable | Purpose |
|------|----------|---------|
| `frontend/.env.local` | `BFF_INTERNAL_URL` | BFF URL for Next.js rewrite (default: `http://localhost:5000`) |
| `.env/bff.env` | `FRONTEND_URL` | Allowed CORS origin |
| `.env/bff.env` | `CALLMEBOT_PHONE` | Nisha's WhatsApp number |
| `.env/bff.env` | `CALLMEBOT_APIKEY` | CallMeBot API key |

---

## Running the Project

```bash
# From TTT/ root — starts both frontend (port 8000) and BFF (port 5000)
npm run dev

# Build frontend only (SSG)
npm run build

# Start production
npm run start
```
