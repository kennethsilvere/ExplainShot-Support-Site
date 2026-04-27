# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A small **Next.js** marketing/support site for the **ExplainShot** iPhone app. The site doubles as the App Store **Support URL** during App Review and as a public product page.

Source-of-truth assets:

- `description.txt` — one-paragraph product pitch. The hero copy and meta description are derived from this.
- `ExplainShot-screenshots/` — original PNG screenshots from the iPhone app (12 files). The site uses 6 of these; copies live at `public/screenshots/`. Treat the top-level folder as canonical and re-copy from it if you need to update the gallery.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (CSS-first config — see `@theme inline` block in `src/app/globals.css`; there is no `tailwind.config.ts`)
- Geist + Geist Mono via `next/font/google`

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build (Turbopack, prerenders all pages as static)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (Next.js config)

## Routes

- `/` — single-page marketing/support home (hero, features, how-it-works, screenshots, FAQ, contact). Lives at `src/app/page.tsx`.
- `/privacy`, `/terms`, `/contact` — **intentional stub pages** with TODO content. Layout and shared header/footer are wired up; the actual policy/terms/extended contact copy will be filled in before launch. Don't delete the stubs — App Review needs the routes to resolve.

All four pages are statically prerendered (`○ (Static)` in the build output).

## Brand tokens

Defined as CSS variables in `src/app/globals.css` and exposed to Tailwind via `@theme inline`:

- `--background` `#f7f2ea` (warm off-white, matches the iPhone app's bg)
- `--foreground` `#0b1220`
- `--muted` `#5b6172`
- `--accent` `#2f7bff` (the app's signature blue)
- `--card` `#ffffff`
- `--border` `#e7e1d6`

Use them in JSX via `bg-[color:var(--accent)]`, `text-[color:var(--muted)]`, etc.

## Product context (from `description.txt`)

ExplainShot's core value proposition: **screenshot → instant explanation**. The iPhone app accepts a screenshot via the iOS Share sheet and returns an explanation. Three explicit use cases are called out:

- Step-by-step math problem solving
- Code and error explanation with fixes
- Plain-language breakdown of complex text

Positioned as "Photomath, but for everything." Preserve the single-action, low-friction framing in any new copy.

## Known TODOs (intentional)

Search `TODO` in `src/` to find them:

- App Store badge in the hero — wire up once the app is approved.
- `og:image` in `src/app/layout.tsx` metadata.
- Full Privacy Policy in `src/app/privacy/page.tsx`.
- Full Terms of Service in `src/app/terms/page.tsx`.
- Additional contact options in `src/app/contact/page.tsx`.

Public support email throughout the site: `kennethsilvere93@gmail.com`.

## Gotchas

- Tailwind v4 here — no `tailwind.config.ts`. Add design tokens in `globals.css` under `@theme inline`, not in a JS config.
- Screenshots in `public/screenshots/` are copies. If you change them, also update `ExplainShot-screenshots/` (or vice versa) so the source of truth stays in sync.
- Image dimensions for the gallery use a fixed `aspect-[9/19.5]` container with `next/image fill` — the screenshots are iPhone-sized PNGs (~1170×2532). Don't switch to fixed `width`/`height` without picking matching numbers.
