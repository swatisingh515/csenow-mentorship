# CSENow — UPSC Mentorship Platform

A modern rebuild of the CSENow site: **Next.js 16 (App Router) + TypeScript + Tailwind v4**,
backed by **Supabase** (Postgres + Storage), deployed on **Vercel**.

Same look and features as the original single-file site — but content is now stored in a
shared cloud database, so posts the mentors publish are visible to **every** student on
every device (the original stored everything in per-browser `localStorage`).

## Features

**Public site**
- **Home** — hero, marquee, stats, about, mentors, latest posts, CTA
- **Courses** — filterable program cards with pricing + downloadable PDF brochures
- **Current Affairs** — sub-tabs (All / Daily CA / Editorial / MCQ / PYQ / Answer Writing / Essay),
  sidebar filters with live counts, recent posts, share buttons
- **Resources & Contact** — study materials, channels, testimonials, enquiry form (saved to DB)

**Admin panel** (`/admin`, single shared password)
- Dashboard with stats + recent posts
- **Post Content** — block editor (paragraph / heading / bullets / highlight / divider) for
  CA/Editorial/Answer/Essay, and a question editor (4 options, correct answer, explanation) for MCQ/PYQ
- All Posts (list + delete), Programs (CRUD), Upload PDFs (Supabase Storage), Settings (backup export)

## Architecture / security

- Public pages are **Server Components** reading via the Supabase **anon** key. RLS allows
  `SELECT` only, so the anon key is safe in the browser.
- Every admin mutation is a **Server Action** that (1) verifies a signed, httpOnly admin cookie
  and (2) uses the Supabase **service-role** key, which never reaches the browser.
- Admin login checks `ADMIN_PASSWORD` server-side and sets the signed cookie (`AUTH_SECRET`).

## Local setup

1. **Install**
   ```bash
   npm install
   ```

2. **Create a Supabase project** → Project Settings → API. Copy the Project URL, `anon` key,
   and `service_role` key.

3. **Run the SQL** in the Supabase SQL Editor:
   - `supabase/schema.sql` — tables, RLS policies, `brochures` storage bucket
   - `supabase/seed.sql` — the 4 default programs

4. **Env vars** — copy `.env.example` to `.env.local` and fill in real values:
   ```bash
   cp .env.example .env.local
   ```
   | var | what |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key |
   | `SUPABASE_SERVICE_ROLE_KEY` | service-role key (server only) |
   | `ADMIN_PASSWORD` | the mentor login password |
   | `AUTH_SECRET` | random 32+ char string (`openssl rand -hex 32`) |

5. **Run**
   ```bash
   npm run dev      # http://localhost:3000
   ```
   Admin: <http://localhost:3000/admin> → username `admin`, password = your `ADMIN_PASSWORD`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **New Project** → import the repo (Next.js auto-detected).
3. Add all 5 environment variables from `.env.local` in **Project Settings → Environment Variables**
   (mark `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `AUTH_SECRET` as sensitive; use a strong
   production `ADMIN_PASSWORD`).
4. **Deploy.** Supabase is already live (managed) — no separate backend deploy.
5. (Optional) add a custom domain in Vercel → Settings → Domains.

## Project structure

```
src/
  app/
    (site)/            public pages (Home, Courses, Current Affairs, Resources)
    admin/             login + (dash) auth-gated admin routes
    actions/           server actions (auth, posts, programs, pdfs, enquiries, settings)
    layout.tsx         fonts + Toaster
    globals.css        design tokens + component styles (ported 1:1)
  components/
    site/              Navbar, Footer, PostCard, CoursesView, CurrentAffairsView, ...
    admin/             PostEditor, ProgramsManager, PdfManager, AdminTabs, ...
  lib/
    supabase/          public (anon) + server (service-role) clients
    auth.ts            signed-cookie admin auth
    queries.ts         public reads   |  admin.ts  admin reads
    constants.ts types.ts format.ts
supabase/
  schema.sql  seed.sql
```

## Notes

- Public read pages use `export const dynamic = "force-dynamic"` so newly published content
  appears immediately; admin actions also call `revalidatePath`.
- Tailwind v4 is configured via `@import "tailwindcss"` in `globals.css`; the visual design is
  plain CSS ported from the original for a pixel-faithful match.
