# Burrow 🐰

> You, reflected.

A student wellbeing app that holds up a mirror before burnout takes over — and opens a quiet, anonymous door to support.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add environment variable:
   - `ANTHROPIC_API_KEY` = your Anthropic API key
4. Deploy — done.

## Flow

1. **Onboarding** — Pick your avatar (your digital self), enter your name
2. **Dashboard** — Passive signals reflected through your avatar's state
3. **Realization moment** — Avatar looks drained, app asks: *"Do you want to talk?"*
4. **Chatroom** — Anonymous token session with Teddy (AI), no data stored

## Demo

Use the state switcher on the dashboard to simulate: okay → mild → moderate → overwhelmed

## Stack

- Next.js 15 (App Router)
- Framer Motion
- Claude API (Teddy the support AI)
- Deployable on Vercel
