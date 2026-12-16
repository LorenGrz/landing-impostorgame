# AGENTS.md

Single source of truth for humans and AI agents working on this repo. If this file and the code
disagree, the code wins: fix this file.

## Purpose

Static portfolio landing for **ImpostorGame** (separate repo, `LorenGrz/ImpostorGame`): the impostor
party game played in a group by passing one phone around. This repo has **no game logic**: it
describes the game with real screenshots and links to the live game and its repository.

- Game: https://lorengrz.github.io/ImpostorGame/
- Landing: https://lorengrz.github.io/landing-impostorgame/
- Same pattern as the sibling landings (`landing-humandetector`, `landing-anotadortruco`,
  `landing-mecanografiagame`, ...): a Next.js static export deployed to GitHub Pages.

## Map

| Path | What it holds |
|---|---|
| `app/layout.tsx` | `<html lang="es">`, the game's font (Bricolage Grotesque), head tags (title, description, Open Graph, icon, theme-color), the taste kit's stylesheet and head line |
| `app/page.tsx` | The whole page, in Spanish: hero, "Una ronda en tres pasos", "Funciones del juego", "Capturas" (the iris-opens moment), closing and footer |
| `app/globals.css` | Tailwind, the kit's tokens set to the game's palette, `.wrap`, `.section`, `.btn`, `.phone` |
| `components/Phone.tsx` | One framed screenshot from `public/screens` |
| `components/KitLoader.tsx` | Loads the kit's `motion.js` and moments loader after hydration |
| `lib/base.ts` | `BASE` (the Pages basePath for plain `public/` URLs) and the outside URLs |
| `public/screens/*.webp` | Real screenshots of the live game at 390x844 (2x), captured on 2026-12-16 with puppeteer-core and Chrome by walking two rounds (generic names `Jugador N`, Picante left out of the drawn words). Hero: `pass`, `impostor`. Steps: `setup` (Ajustes), `crew` (held card), `vote`. Features: `themes` (16 themes open), `install`. Capturas: `random`, `similar`, `running`, `reveal2` (a round with two impostors) |
| `public/og.jpg` | Open Graph image: three of the same captures side by side (closed card, impostor card, the final with the winner), 1200x630 |
| `public/icon.svg`, `public/icon-192.png` | The game's own icon |
| `public/assets/` | Unchanged copies of the taste skill's motion layer and the iris-opens moment. Never edit them: the taste gate fails an edited kit file |
| `tailwind.config.ts` | The game's palette (`night`, `table`, `line`, `paper`, `chalk`, `coral`, `sage`), copied by hand from the game's `app/globals.css` |

## Stack

Next.js 16 (App Router, `output: 'export'`, `images.unoptimized`, `trailingSlash`), React 19,
TypeScript (strict), Tailwind CSS 3, ESLint 9 with `eslint-config-next`. npm with `package-lock.json`.
Node 22 (the CI version).

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
npm run lint
```

## Deploy

`.github/workflows/deploy.yml` runs on every push to `master` (and by hand): Node 22, `npm ci`,
`npm run build`, then uploads `./out` to GitHub Pages. `GITHUB_ACTIONS` turns on the
`/landing-impostorgame` basePath (`next.config.js` and `lib/base.ts`), so a local build serves from `/`.

## Conventions

- Look: the game's own palette and typeface, not a new brand. Body text is `paper` at 75% (`chalk` only
  for short labels) so it keeps 7:1 contrast on `night`.
- Copy in rioplatense Spanish (vos, tenés). Every fact comes from the game's README or its screens:
  no invented players, ratings, downloads or quotes.
- Screenshots: real captures of the live game, WebP, with real `alt` text and no captions. No HTML mocks
  of the game's UI. When the game changes a screen, recapture it instead of keeping the old one.
- Motion follows the taste skill: the hero enters once (`data-enter`), the kit's hover and press layer
  on `.btn` and links, and one moment (`iris-opens` on `#capturas`). Page CSS never sets a `.btn`'s
  `transform` or `transition`.
- `.taste-skill/` and `shots/` hold local check output and are ignored by git.
- Commits are Conventional Commits; `master` is the base and the release branch.
