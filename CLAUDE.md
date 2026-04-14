# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server (defaults to port 3000, falls back automatically)
npm run build     # production build → ./build/
```

No test runner or linter is configured.

## Architecture

The entire game lives in `src/App.tsx` — a single React component with no routing or additional pages.

**Game state** is managed with `useState`:
- `boxes` — array of `Box` objects (`id`, `isOpen`, `hasTreasure`)
- `score` — integer; +100 for treasure, -50 for skeleton
- `gameEnded` — boolean that locks further clicks

**Game flow**: `initializeGame()` randomly assigns treasure to one of three boxes. `openBox()` updates box state inside a `setBoxes` callback (to avoid stale closure on `score`) and immediately checks win/end conditions. The game ends when the treasure box is opened or all boxes are opened.

**UI**: Animated with `motion/react` (Framer Motion). Styled with Tailwind CSS. The shadcn/ui component library is installed under `src/components/ui/` — all primitives are available (Button, Dialog, Card, etc.) but most are unused by the game currently.

**Assets**:
- `src/assets/` — chest images (`treasure_closed.png`, `treasure_opened.png`, `treasure_opened_skeleton.png`, `key.png`)
- `src/audios/` — `chest_open.mp3` (treasure), `chest_open_with_evil_laugh.mp3` (skeleton)

**Path alias**: `@` resolves to `src/` (configured in `vite.config.ts`).

**Build output** goes to `build/` (not the default `dist/`).
