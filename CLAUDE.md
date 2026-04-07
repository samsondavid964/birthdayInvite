# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Birthday potluck invitation website for "Dafe's Birthday Potluck" (April 11th). Two versions exist side-by-side:

- **`index.html`** — Original standalone HTML version with inline CSS/JS and Supabase SDK loaded via CDN
- **`app/`** — Next.js 16 (React 19) rewrite using TypeScript, Tailwind CSS v4, and Framer Motion

The Next.js app is the active version under development.

## Commands

All commands run from the `app/` directory:

```bash
cd app
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

## Architecture (Next.js app)

- **App Router** with a single page (`src/app/page.tsx`) — the entire site is one scrollable page
- **Layout** (`src/app/layout.tsx`) — loads three Google fonts via `next/font`: Syne (display), Outfit (body), Caveat (handwritten), exposed as CSS variables
- **Styling** — Tailwind CSS v4 with `@theme inline` block in `globals.css` defining the design tokens (blues, grays, font families). Uses CSS variable references in class names (e.g., `var(--color-blue)`)
- **Supabase** (`src/lib/supabase.ts`) — client for the potluck claim system. The `PotluckMenu` component lets guests claim menu items, stored in Supabase
- **Data** (`src/lib/data.ts`) — static guest list (`GUESTS`) and potluck items (`POTLUCK_ITEMS`) arrays
- **Components** — all in `src/components/`:
  - `PotluckMenu` — interactive claim form backed by Supabase
  - `GuestCarousel` — horizontally scrolling guest photos
  - `PhotoStrip` — scrolling photo strip of the birthday person
  - `Countdown` — countdown timer to the event
  - `Confetti` / `Particles` — canvas-based visual effects
  - `ScrollReveal` — intersection observer fade-in wrapper
  - `ui/falling-pattern.tsx`, `ui/image-auto-slider.tsx` — reusable UI primitives

## Important Notes

- **Next.js 16**: This version has breaking changes from earlier Next.js versions. Read guides in `node_modules/next/dist/docs/` before writing code that touches Next.js APIs.
- **Static images** are served from `app/public/` — guest photos in `public/guests/`, birthday person photos in `public/edafe/`
- **Design language**: Dark theme (black background, blue accents `#2563EB`/`#60A5FA`), playful/humorous tone throughout copy
