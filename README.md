# Layerloom

A clean daily tile-chain puzzle about tracing shared visual layers and lifting the board clean.

Layerloom is a pattern-recognition game built around one core move: choose a tile, then keep selecting tiles that share an exact visible layer with the active tile. Valid links peel matching layers away from both tiles. The board is solved when every layer is gone.

## Product Direction

Layerloom should feel precise, quiet, and satisfying:

- Light, stark interface with the board as the main object.
- Visual layer matching over text-heavy instruction.
- Game-native language: threads, lifted layers, false matches, cleared boards.
- Secondary controls hidden until needed.
- Daily puzzle identity with replayable modes.

## Features

- Seeded daily puzzles by date, mode, and theme.
- Multiple modes including Calm, Classic, Blitz, Grandmaster, Memory Fog, Lockstep, Chaos, and Perfect Route.
- Procedural board generation with solver-backed acceptance checks.
- Layer peeling, scoring, combos, undo, mistake limits, timers, and progress tracking.
- Local settings and completion stats.
- Shareable result text.
- Colorblind cue mode.

## Stack

- React 19
- TypeScript
- Vite
- Vitest
- Testing Library
- Lucide React

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Project Structure

```text
src/
  App.tsx                 App shell and game flow
  components/             Board, tiles, HUD, panels, sharing
  lib/                    Game engine, generator, solver, scoring, storage
  test/                   Unit and component tests
  styles.css              Visual system and responsive layout

docs/design/              Product and design-system notes
```

## Design Notes

The design docs in `docs/design/` capture the broader product thinking, validation checklist, component direction, and shipping plan. The current implementation favors the app itself over a landing page: opening Layerloom should put the player directly at the board.

## Quality Bar

Before shipping a change:

```bash
npm test
npm run build
```

For visual changes, manually check:

- Desktop board framing.
- Mobile board legibility.
- Control drawer behavior.
- Active, hint, invalid, cleared, locked, and completed states.
- Share result readability.

## Repository Status

This is a private project owned by Harsh Mathur.
