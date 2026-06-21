# Daily Ledger — Carbon Footprint Awareness Platform

Built for **PromptWars: Build with AI — Challenge 3**.

A daily-habit tracker that helps people understand, log, and reduce their personal carbon footprint — one entry at a time, like a paper ledger.

## What it does

- **Sign in** with a magic link (email-based, no password to manage).
- **Log activities** via one-tap quick-add presets (drove to work, ate a meat meal, etc.) or manual entry across transport, food, and energy.
- **See today's total** on a signature gauge that compares against the daily national average.
- **Track trends** over the last 7 days with a bar chart benchmarked against the daily average.
- **Get a category breakdown** (transport / food / energy) with a personalized tip pointing at your biggest contributor.

## Stack

- **Frontend:** React + Vite
- **Backend / DB:** Supabase (Postgres + Auth, Row Level Security so each user only sees their own data)
- **Charts:** Recharts
- **Deploy:** Vercel

## Emission factors

Approximate, widely-cited averages — sufficient for an awareness tool, not certified carbon accounting:

| Activity | Factor |
|---|---|
| Car (per km) | 0.192 kg CO₂e |
| Bus (per km) | 0.105 kg CO₂e |
| Bike / walk | 0 kg CO₂e |
| Flight (per km) | 0.246 kg CO₂e |
| Meat-heavy meal | 3.3 kg CO₂e |
| Vegetarian meal | 1.1 kg CO₂e |
| Vegan meal | 0.7 kg CO₂e |
| Electricity (per kWh) | 0.82 kg CO₂e (India grid average) |

Daily benchmark: 5.3 kg CO₂e/day (India per-capita average).

## Local setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a [Supabase](https://supabase.com) project (free tier).

3. In the Supabase SQL Editor, run the schema in `supabase_schema.sql` to create the `entries` table with Row Level Security.

4. In Supabase → Authentication → Providers, make sure **Email** is enabled (magic link sign-in is on by default).

5. Copy `.env.example` to `.env.local` and fill in your project's URL and anon key (Supabase → Project Settings → API):
   ```bash
   cp .env.example .env.local
   ```

6. Run the dev server:
   ```bash
   npm run dev
   ```

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add the same two environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in the Vercel project settings.
4. Deploy. Vercel auto-detects the Vite framework preset.
5. In Supabase → Authentication → URL Configuration, add your deployed Vercel URL to the **Redirect URLs** list so the magic link sign-in works in production.
