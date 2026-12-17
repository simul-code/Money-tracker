# KING777 — Casino Slot Website (Extreme Simulation)

A production-feel **demo** casino slot website for client presentation, modeled after
Bangladeshi betting platforms (takabet / tbajee audit) with a Bengali UI.

> All balances, bonuses and transactions are **simulated**. No real money is involved.

## Features

- **Premium dark/gold + crimson theme** — full Bengali UI, SVG icon set (zero emoji)
- **10-minute auto-credit simulation**
  - Deposit → `Pending` → 10:00 countdown → auto credit + toast
  - Withdraw → balance deducted instantly → `Pending` → 10:00 → `Successful` + toast
  - Timestamp-based timers in `localStorage` (zustand persist) — refresh-safe
- **Full flow:** Register → Login → Deposit → Wait 10 min → Balance credit → Play → Withdraw → Wait 10 min → Success
- **Pages:** Home (hero carousel, offer/winner marquees, game lobby), Login, Register,
  Wallet (deposit / withdraw / history), Game Play (fullscreen iframe), Promotions
  (bonus cards + commission table), Profile (member centre)
- **Demo slot games** embedded via `<iframe>` with live wallet sync over `postMessage`
- **First-visit announcement popup**, mobile bottom navigation, provider strip, footer

## Stack

- Next.js 14 (App Router) · React 18 · Tailwind CSS 3
- Zustand (persisted to localStorage) · react-hot-toast
- AI-generated banner & game thumbnail art (`public/`)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Notes

- Storage key: `king777-casino-v1`
- Transaction window: `TX_DURATION_MIN = 10` in `lib/store.js`
- 18+ · Play responsibly · Demo build
