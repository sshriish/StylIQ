# StylIQ

A premium AI personal stylist — not a shopping site, not just a digital
wardrobe. It learns your wardrobe, body profile, style preferences, outfit
history, weather, and lifestyle to generate genuinely personal outfit
recommendations.

This repo is **Phase 1: Foundation**. It's a real, deployable Next.js app —
landing page, auth, database schema, and the app shell — built to be
extended feature-by-feature (wardrobe AI recognition, the stylist chat,
outfit generator, learning engine, analytics) in the phases that follow.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router), TypeScript |
| Styling | Tailwind CSS, custom design tokens, Framer Motion |
| Database | PostgreSQL via Neon, Prisma ORM |
| Auth | Clerk |
| Image storage | Cloudinary |
| AI | OpenAI (GPT + Vision) |
| Weather | WeatherAPI.com |
| Deployment | Vercel |

## What's in Phase 1

- Landing page: hero, features, AI demo, wardrobe/stylist/shopping previews,
  testimonials, pricing, FAQ, footer — fully responsive, light/dark mode,
  motion throughout.
- Auth: Clerk sign-in/sign-up, middleware-protected app routes.
- Full Prisma schema: users, profiles, preferences, wardrobe items + images +
  metadata, accessories, recommendations, outfit history, style goals,
  outfit inspiration, AI memory, Style DNA, chat sessions/messages, weather
  history, shopping suggestions, laundry, analytics snapshots.
- App shell: sidebar-navigated dashboard, wardrobe, and onboarding pages
  wired to real auth and ready for the data layer.
- Client stubs for OpenAI, Cloudinary, and the weather API, ready to wire
  into server actions.

## What's next (not in this build)

Conversational onboarding logic, the wardrobe upload → background removal →
AI recognition pipeline, the AI stylist chat, the outfit generator, the
learning/feedback loop, dashboard widgets with real data, wardrobe
analytics, and Style DNA computation. The schema and shell already model
all of these — the next phases wire them up.

## Local setup

```bash
npm install
cp .env.example .env
```

Fill in `.env`:

1. **Neon** — create a project at [neon.tech](https://neon.tech), copy the
   pooled connection string into `DATABASE_URL` and the direct connection
   string into `DIRECT_URL`.
2. **Clerk** — create an app at [clerk.com](https://clerk.com), copy the
   publishable and secret keys.
3. **Cloudinary** — create an account, copy cloud name / API key / secret,
   and create an unsigned upload preset named `styliq_unsigned` (or
   update the env var to match).
4. **OpenAI** — copy an API key with GPT-4o / Vision access.
5. **WeatherAPI** — free tier key from [weatherapi.com](https://weatherapi.com).

Push the schema to your database:

```bash
npm run db:push
```

Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deploying to Vercel

1. Push this repo to GitHub (see below).
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Add all variables from `.env.example` in **Project Settings → Environment
   Variables**.
4. Deploy. `postinstall` runs `prisma generate` automatically; `db:push` (or
   a migration) should be run once against the production database before
   first use — either locally against the prod `DATABASE_URL`, or via a
   Vercel deploy hook.
5. In Clerk's dashboard, add your Vercel domain to the allowed origins and
   set the production keys as env vars.

## Pushing to GitHub

```bash
cd styliq
git init
git add .
git commit -m "Initial commit: StylIQ foundation (landing, auth, schema, app shell)"
git branch -M main
git remote add origin https://github.com/<your-username>/styliq.git
git push -u origin main
```

## Folder structure

```
app/
  (auth)/sign-in, sign-up      Clerk auth pages
  onboarding/                  Conversational onboarding (shell — phase 2)
  dashboard/                   Main dashboard (shell — phase 2 for widgets)
  wardrobe/                    Digital wardrobe (shell — phase 2 for uploads)
  api/health/                  Health check route
  layout.tsx, page.tsx, globals.css
components/
  landing/                     All landing page sections
  ui/                          Reusable primitives (button, card, badge, accordion)
  app-shell.tsx                Authenticated app sidebar shell
  theme-provider.tsx
lib/
  prisma.ts, utils.ts, openai.ts, cloudinary.ts, weather.ts
prisma/
  schema.prisma                 Full data model
middleware.ts                   Clerk route protection
```
