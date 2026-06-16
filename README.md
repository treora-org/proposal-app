# 💕 Will You? — A Proposal Web App

A cute, romantic, fully responsive proposal flow:

1. **Will you be my girlfriend?** — the **No** button shrinks & runs while **Yes** grows over 5 clicks until it fills the screen.
2. **"Wait… you actually said yes??"** → plan a date.
3. Pick a **date & time**.
4. Pick the **food** from pictorial cards.
5. **Final page** — silently emails the reminder + a calendar invite (`.ics` with a 1-hour-before alarm) to the configured address, and shows: *"Glad you didn't say no. Be ready by … I will come and get you."*

Built with Vite + React + TypeScript, Framer Motion, and Resend.

## Setup

```bash
npm install
cp .env.example .env.local   # then edit .env.local
```

Edit `.env.local`:

- `RESEND_API_KEY` — get a free key at https://resend.com → API Keys
- `INVITE_TO` — recipient (defaults to `ankusharyan4@gmail.com`)
- `INVITE_FROM` — on the free tier keep `Proposal <onboarding@resend.dev>`; to use your own domain, verify it in Resend first.

## Run locally

Frontend **and** the email API together (recommended):

```bash
npx vercel dev
```

Frontend only (the `/api/send-invite` call won't work — UI still shows the "couldn't send" fallback):

```bash
npm run dev
```

## Deploy (Vercel)

```bash
npx vercel        # link & deploy
```

Then add `RESEND_API_KEY` (and optionally `INVITE_TO` / `INVITE_FROM`) under **Project → Settings → Environment Variables**, and redeploy.

## Customize

- Question / messages: `src/pages/*.tsx`
- Colors & fonts: `src/styles/theme.css`
- Food options: `FOODS` in `src/pages/Food.tsx`
- Email content & calendar event: `api/send-invite.ts`
