# Nexcent — Minimal Landing Page

SDE-1 assessment: a pixel-informed recreation of the [Nexcent Figma design](https://www.figma.com/proto/NX5vl6kszVZ0OFVLAKJtSn/Minimal-Landing-Page-Design-%7C-Website-Home-Page-Design-%7C-Agency-Website-UI-Design--Community-), built as a modern, fully SSR Next.js application.

## Tech stack

- **Next.js 14** (App Router)
- **React 18** — Server Components by default
- **TypeScript** — strict mode
- **Tailwind CSS** — custom brand tokens (`#4CAF4F` green, ink neutrals)
- **lucide-react** — icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint
```

## Architecture

The codebase enforces a strict separation between **content**, **presentation**, and **composition**.

```
minimal-landing/
├── app/                    # Next.js App Router — SSR by default
│   ├── layout.tsx          # Root layout + fonts + metadata
│   ├── page.tsx            # Home page composes all sections
│   └── globals.css         # Tailwind base
│
├── components/
│   ├── layout/             # Chrome (Header, Footer)
│   ├── sections/           # Page sections (Hero, Stats, Blog, …)
│   └── ui/                 # Reusable primitives (Button, Icon, …)
│
├── data/                   # All content as JSON — the "CMS"
│   ├── site.json
│   ├── navigation.json
│   ├── hero.json
│   ├── clients.json
│   ├── community.json
│   ├── stats.json
│   ├── feature.json
│   ├── testimonial.json
│   ├── blog.json
│   ├── cta.json
│   └── footer.json
│
├── types/content.ts        # TypeScript interfaces for all content
├── lib/content.ts          # Typed loader — single import surface
│
├── public/images/          # SVG assets (logo, illustrations, client logos)
├── tailwind.config.ts      # Design tokens
└── next.config.mjs
```

### Principles followed

1. **Server-side rendering everywhere.** Every component is a React Server Component — no `"use client"` anywhere in the tree. All HTML is rendered on the server.

2. **Content is data, not code.** Not a single string, link, or image URL is hardcoded inside a component. All content lives in `data/*.json` and is loaded through the typed `lib/content.ts` module. Editing copy never requires touching a component.

3. **Type-safe content layer.** `types/content.ts` defines interfaces for every JSON schema. The loader in `lib/content.ts` casts each JSON to its type, so consumers get autocomplete and compile-time safety.

4. **Single-responsibility components.**
   - `ui/` — primitives, each does one thing (`Button`, `SectionHeading`, `FeatureCard`, `StatCard`, `BlogCard`, `Icon`, `Section`).
   - `sections/` — compose primitives, hydrate them with content from `lib/content.ts`.
   - `layout/` — page chrome (`Header`, `Footer`).

5. **Responsive first.** Tailwind's mobile-first breakpoints. Every grid collapses to a single column below `md` (768 px). The hero, feature block, and testimonial reflow their image + text pair on small screens.

6. **Design tokens over magic values.** Brand colors, ink neutrals, and surface backgrounds are defined in `tailwind.config.ts` and consumed via utility classes (`bg-brand`, `text-ink-900`, `bg-surface-50`). No hex codes scattered through components.

## Sections implemented

| # | Section          | File                                        |
|---|------------------|---------------------------------------------|
| 1 | Header           | `components/layout/Header.tsx`              |
| 2 | Hero             | `components/sections/Hero.tsx`              |
| 3 | Client logos     | `components/sections/Clients.tsx`           |
| 4 | Community cards  | `components/sections/Community.tsx`         |
| 5 | Stats            | `components/sections/Stats.tsx`             |
| 6 | Feature block    | `components/sections/FeatureBlock.tsx`      |
| 7 | Testimonial      | `components/sections/Testimonial.tsx`       |
| 8 | Blog             | `components/sections/Blog.tsx`              |
| 9 | CTA banner       | `components/sections/CtaBanner.tsx`         |
| 10| Footer           | `components/layout/Footer.tsx`              |

## How to change content

Edit the relevant JSON file in `data/`. No component changes needed.

Example — change the hero headline:

```jsonc
// data/hero.json
{
  "titleLeading": "Your new headline",
  "titleAccent": "with green accent",
  "description": "...",
  ...
}
```

## Deploy

The project is ready for Vercel:

```bash
vercel
```

Or any host that supports Next.js SSR.
