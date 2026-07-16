# Aurum Capital

> Institutional-grade digital asset investing — front-end & simulated backend.

A premium, dark/gold themed cryptocurrency investment platform built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Radix UI**. Designed to the same production-quality bar as a $20k agency build.

## ⚠️ Demo Notice

This is a **demo / prototype**. All market prices, balances, yields, and portfolio figures are **simulated** for illustration only. There is **no real trading, custody, wallet integration, or movement of funds**. Nothing here constitutes financial advice.

## Features

| Page | Description |
|------|-------------|
| `/` | Landing page — hero, live market snapshot, feature grid, CTA |
| `/markets` | Market table (BTC, ETH, SOL, XRP, ADA, AVAX, DOT, USDC) with sparklines |
| `/invest` | Managed strategies + plan comparison |
| `/staking` | Yield cards with APY, risk, and lockup |
| `/pricing` | Tiered pricing (Starter / Wealth / Private) + FAQ |
| `/about` | Brand story and company stats |
| `/login`, `/register` | Auth screens (redirect to dashboard) |
| `/dashboard` | Portfolio with holdings, P&L, and performance chart |
| `/api/markets` | Mock API returning jittered prices |

## Tech Stack

- Next.js 14 (App Router, static export friendly)
- TypeScript
- Tailwind CSS (custom gold/ink theme)
- Radix UI primitives (`react-slot`, `react-select`, `react-tabs`)
- lucide-react icons
- class-variance-authority + tailwind-merge

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & start for production:

```bash
npm run build
npm run start
```

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Deploy

Includes `netlify.toml` with `@netlify/plugin-nextjs`:

```bash
# Connect the repo to Netlify, or deploy manually:
netlify deploy --prod
```

## Project Structure

```
app/
  page.tsx              # landing
  markets/              # market table
  invest/               # strategies + plans
  staking/              # yield cards
  pricing/              # pricing + FAQ
  about/                # brand story
  login/  register/     # auth
  dashboard/            # portfolio
  api/markets/          # mock API
components/
  site-header.tsx  site-footer.tsx  sparkline.tsx
  ui/                   # button, card, input, label, badge, tabs
lib/
  data.ts               # mock assets, holdings, plans
  utils.ts              # cn() helper
```

---

© Aurum Capital Technologies Ltd. — Demo project. Figures shown are illustrative.
