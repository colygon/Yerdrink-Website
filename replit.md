# YERDRINK Landing Page

## Overview

YERDRINK is a consumer-facing landing page for an organic sparkling yerba mate energy drink brand. The site is a high-converting, mobile-first landing page designed to establish brand presence, capture leads (newsletter signups, ambassador applications, wholesale inquiries), and communicate the brand's mission of funding clean water projects globally.

The application follows a full-stack TypeScript architecture with a React frontend and Express backend, using PostgreSQL for data persistence. It's a single-page marketing site with form-driven lead capture endpoints.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript, using Vite as the build tool
- **Routing:** Wouter (lightweight router) — currently only two routes: Home (`/`) and a 404 catch-all
- **Styling:** Tailwind CSS v4 (using `@tailwindcss/vite` plugin), with shadcn/ui components (new-york style)
- **Fonts:** Unbounded (display/headlines) and Plus Jakarta Sans (body text), loaded via Google Fonts
- **Animations:** Framer Motion for scroll-triggered animations and micro-interactions
- **State Management:** TanStack React Query for server state; no global client state library
- **Component Organization:**
  - `client/src/components/landing/` — Active landing page sections (Hero, WhatIsYerdrink, IngredientsBreakdown, WhyItsDifferent, Mission, SocialFeed, Ambassador, Wholesale, Press, Footer, Navbar)
  - `client/src/components/` — Legacy/pitch-deck-style components (kept but not currently imported in the home page)
  - `client/src/components/ui/` — shadcn/ui primitives (Button, Dialog, Input, Toast, etc.)
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend
- **Framework:** Express.js running on Node.js with TypeScript (via tsx)
- **API Pattern:** RESTful JSON endpoints under `/api/` prefix
- **Endpoints:**
  - `POST /api/ambassador` — Submit ambassador application
  - `POST /api/wholesale` — Submit wholesale inquiry
  - `POST /api/newsletter` — Subscribe to newsletter (unique email enforced)
  - `POST /api/contact` — Submit contact form
- **Validation:** Zod schemas (generated from Drizzle table definitions via `drizzle-zod`) validate all incoming request bodies
- **Storage Layer:** `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation using Drizzle ORM — all database access goes through the `storage` singleton
- **Dev vs Prod:**
  - Development: Vite dev server middleware is mounted on the Express app (HMR via `server/vite.ts`)
  - Production: Static files served from `dist/public` (built by Vite), with SPA fallback to `index.html`

### Database
- **Database:** PostgreSQL (required — `DATABASE_URL` environment variable must be set)
- **ORM:** Drizzle ORM with `drizzle-kit` for schema management
- **Schema Location:** `shared/schema.ts` — shared between frontend and backend
- **Tables:**
  - `ambassador_applications` — fullName, email, instagram, tiktok, city, reason, createdAt
  - `wholesale_inquiries` — businessName, contactName, email, phone, businessType, location, message, createdAt
  - `newsletter_signups` — email (unique), createdAt
  - `contact_submissions` — name, email, and other fields, createdAt
- **Migrations:** Use `npm run db:push` (drizzle-kit push) to sync schema to database — no migration files needed for development

### Build System
- **Client Build:** Vite builds to `dist/public/`
- **Server Build:** esbuild bundles server code to `dist/index.cjs` (CommonJS output)
- **Build Script:** `script/build.ts` orchestrates both builds, with an allowlist of dependencies to bundle (reducing cold start syscalls) while externalizing the rest
- **Dev Command:** `npm run dev` starts the full-stack dev server with HMR on port 5000

### Project Structure
```
├── client/               # Frontend React app
│   ├── index.html        # HTML entry point
│   ├── public/           # Static assets
│   └── src/
│       ├── components/
│       │   ├── landing/  # Active landing page sections
│       │   ├── ui/       # shadcn/ui components
│       │   └── *.tsx     # Legacy components (not in use)
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities (queryClient, cn helper)
│       ├── pages/        # Page components (home, not-found)
│       ├── main.tsx      # React entry point
│       └── index.css     # Global styles + Tailwind config
├── server/               # Backend Express app
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Database access layer
│   ├── db.ts             # Drizzle/PostgreSQL connection
│   ├── vite.ts           # Vite dev middleware setup
│   └── static.ts         # Production static file serving
├── shared/
│   └── schema.ts         # Drizzle schema + Zod validators (shared)
├── attached_assets/      # Brand assets, images, reference docs
├── script/
│   └── build.ts          # Production build script
└── migrations/           # Drizzle migration output directory
```

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `pg` Pool driver. Connection string from `DATABASE_URL` environment variable. Used through Drizzle ORM.
- **Neon Serverless** (`@neondatabase/serverless`) — Listed as a dependency (likely for Neon-hosted PostgreSQL compatibility), though the active `db.ts` uses the standard `pg` Pool.

### Key NPM Packages
- **Drizzle ORM + drizzle-zod + drizzle-kit** — Database ORM, schema-to-validation bridge, and schema push tooling
- **Framer Motion** — Animation library used heavily throughout landing page sections
- **TanStack React Query** — Server state management for API calls
- **shadcn/ui ecosystem** — Radix UI primitives, class-variance-authority, clsx, tailwind-merge, cmdk
- **zod + zod-validation-error** — Schema validation on both client and server
- **wouter** — Lightweight client-side routing
- **express-session + connect-pg-simple** — Session infrastructure (available but not actively used for auth on this marketing site)

### External Services & Links
- **Linktree** — `linktr.ee/yerdrink` used as social aggregator link
- **Instagram/TikTok** — Social media CTAs point to `@yerdrink` profiles
- **Email** — Contact forms reference `adam@yerdrink.com`, `thomas@yerdrink.com`, `press@yerdrink.com`
- **Google Fonts** — Unbounded and Plus Jakarta Sans loaded externally

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** — Error overlay in development
- **@replit/vite-plugin-cartographer** — Dev-only Replit integration
- **@replit/vite-plugin-dev-banner** — Dev-only banner
- **vite-plugin-meta-images** — Custom plugin that sets OpenGraph image URLs based on Replit deployment domain