# LOCO Landing Page

The high-octane, accessible, and kinetic landing page for **LOCO** — the real-time location social network. Built by Lore Chiepe at Queen's University.

Inspired by the bold, kinetic aesthetics of [landonorris.com](https://landonorris.com/) and powered by React, Tailwind CSS, and Vite.

## Features
- **Kinetic Hero & Telemetry**: Live coordinate ping, neon accents, and interactive phone frame with radar sweep simulation.
- **Dual Infinite Marquee Tickers**: Forward and reverse speed tickers displaying app values and systems.
- **Interactive Radar Simulator**: Clickable Queen's campus signals (Stauffer Library, Goodwin Hall CS lab, Market Square).
- **Live Review & Feedback Engine**: 
  - Dynamic community testimonials wall with star rating breakdown.
  - Interactive modal with 5-star picker, category filter, instant confetti burst, and `localStorage` persistence.
- **Creator Feature**: Lore Chiepe's background (Botswana to Queen's CS Software Design on full scholarship).
- **Beta Access Waitlist**: High-conversion terminal card with instant clipboard referral share.
- **Accessibility**: 100% WCAG 2.1 AA compliant, semantic landmarks, keyboard focus rings, and `prefers-reduced-motion` fallbacks.

## Launch to Public (Free on Vercel)

### Option 1: Via GitHub (Recommended)
1. Push this folder to a new GitHub repository (e.g. `github.com/Lchiepe/loco-landing`).
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `loco-landing` repo.
4. Click **Deploy**. Vercel will build and assign you a free `https://loco-landing.vercel.app` public link within 30 seconds!

### Option 2: Via Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the 3 prompts and your site will be live immediately.
