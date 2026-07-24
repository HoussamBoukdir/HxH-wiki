# Hunter Wiki

A fan-made Hunter × Hunter encyclopedia — characters, Nen abilities, story arcs, and organizations — built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The production build (`npm run build`) requires network access on first run so `next/font` can fetch Oswald, Inter, and JetBrains Mono from Google Fonts; after that they're cached locally by Next.js.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS** with a custom Hunter-themed design token set (`tailwind.config.ts`)
- **Framer Motion** for hero, scroll-reveal, card hover, and navigation animations
- **Lucide React** for icons
- `next/font/google` for Oswald (display), Inter (body), and JetBrains Mono (data/labels)

## Project structure

```
app/                     Routes (App Router)
  page.tsx               Home
  characters/            Character list + [slug] detail + loading skeleton
  arcs/                  Story arc list + [slug] detail
  nen/                   Nen system overview
  organizations/         Organization list + [slug] detail
  layout.tsx             Root layout, fonts, metadata
  globals.css            Tailwind layers, base styles, reduced-motion handling
  not-found.tsx          Custom 404
components/              Reusable UI (navbar, footer, hero, cards, search overlay, badges…)
data/                    Hunter x Hunter content: characters.ts, arcs.ts, nen.ts, organizations.ts
types/                   Shared TypeScript interfaces
lib/utils.ts             cn() helper, slugify, Nen color mapping
```

## Content & design notes

- **Content** — all character, arc, Nen, and organization entries are real Hunter x Hunter information written from scratch (no Lorem Ipsum), covering the core cast, the Phantom Troupe, the Zoldyck family, and the Chimera Ant royal guard, with room to extend.
- **Portraits** — rather than scraping copyrighted official artwork, character "portraits" are generated hexagonal, Nen-color-coded monogram badges (`components/character-avatar.tsx`). Swap in your own licensed or original artwork by dropping images into `public/images/characters/` and rendering them with `next/image` in place of `<CharacterAvatar />` — the layout, spacing, and hover states are already built to accept a normal image.
- **Signature motif** — a hexagonal "Hunter License" badge (`components/hunter-badge.tsx`) recurs across the navbar, hero, cards, and Nen category markers, echoing the show's Hunter License object.
- **Nen color coding** — each of the six Nen categories (Enhancer, Transmuter, Conjurer, Manipulator, Emitter, Specialist) has a dedicated accent color applied consistently to badges, cards, and detail pages.

## Extending the content

Add a new character by appending an object to the `characters` array in `data/characters.ts` — pages, search, filters, and related-character links are generated automatically from that data, no other file needs to change. The same pattern applies to `data/arcs.ts`, `data/nen.ts`, and `data/organizations.ts`.

## Accessibility & performance

- Visible focus rings (`:focus-visible`) throughout
- `prefers-reduced-motion` respected globally
- Semantic headings, landmark regions, and descriptive `alt`/`aria-label` text
- Static generation (`generateStaticParams`) for every character, arc, and organization page
- Per-route loading skeletons (see `app/characters/loading.tsx`)
