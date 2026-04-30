# AI Sprint Studio

Production-ready starter for an AI training business built with Next.js, Tailwind CSS, TypeScript, Supabase, and Vercel.

## Features

- Landing page with hero, curriculum, testimonials, pricing, and CTA
- Courses page for three offers
- Booking form backed by PostgreSQL
- Company workshop inquiry flow
- Admin dashboard for bookings and leads
- Google OAuth via Supabase
- Resend email integration
- Vercel Analytics and SEO metadata
- WhatsApp floating CTA

## Tech Stack

- Next.js 16 App Router
- Tailwind CSS 4
- TypeScript
- Supabase PostgreSQL + Auth
- Resend
- Vercel

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env.local
```

3. Create a Supabase project and run the SQL in [supabase/schema.sql](/Users/x/Documents/New%20project%202/supabase/schema.sql).

4. In Supabase Auth, enable Google and configure:

- Site URL: your local or deployed app URL
- Redirect URL: `http://localhost:3000/auth/callback`
- Redirect URL: `https://your-domain.vercel.app/auth/callback`

5. Add the environment variables from `.env.example`.

6. Run the app:

```bash
npm run dev
```

## Content Editing

- Marketing copy and course catalog: [src/data/site.ts](/Users/x/Documents/New%20project%202/src/data/site.ts)
- Global shell and metadata: [src/app/layout.tsx](/Users/x/Documents/New%20project%202/src/app/layout.tsx)
- Landing page composition: [src/app/page.tsx](/Users/x/Documents/New%20project%202/src/app/page.tsx)
- Booking API: [src/app/api/bookings/route.ts](/Users/x/Documents/New%20project%202/src/app/api/bookings/route.ts)
- Company leads API: [src/app/api/company-leads/route.ts](/Users/x/Documents/New%20project%202/src/app/api/company-leads/route.ts)

## Deployment

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add the same environment variables in Vercel.
4. Redeploy.

If `ADMIN_EMAILS` is empty or does not include your Google account, the admin page will remain locked after login.
