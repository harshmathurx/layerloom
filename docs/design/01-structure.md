# 01. Structure

## Product Shape

Open directly into the daily puzzle. No marketing surface, no instructional gate, no tutorial wall. The board is visible before any interaction. The rule is learned by playing.

Primary screen (desktop, controls open):

```
+────────────────────────────────────────────────────────────────+
│  ◈ Layerloom   CLASSIC · 2026-06-08     [Chain][Score][Hints]  │
│  ──────────────────────────────────────────────────────────────│
│  FIBROUS VELLUM                                   [≡]          │
│  Paper Garden                                                   │
│  20 tiles / 3 layers / 2 hints                                  │
├────────────────────────────────────────────────────────────────┤
│                                                     ┌──────────┤
│  ┌──────────────────────────────────────────────┐  │  Setup   │
│  │                                              │  │  ───     │
│  │               Layered board                  │  │  Run     │
│  │                                              │  │  ───     │
│  └──────────────────────────────────────────────┘  │  Share   │
│  ▓▓▓▓▓▓▒▒▒▒▒▒▒▒░░░░░░░░░░░░░░░  62% cleared       └──────────┤
│  Chain live  ·  Layer lifted +12 pts  ·  2 hints left          │
+────────────────────────────────────────────────────────────────+
```

Mobile structure:

```
+──────────────────────+
│ ◈ Layerloom  [↩][↺]  │
│ CLASSIC · 2026-06-08 │
│ Chain  Score  Hints  │
│ Paper Garden    [≡]  │
│ ──────────────────── │
│ Board (100% width)   │
│ ── Progress ──────── │
│ Status line          │
│ ── Setup ─────────── │  (below fold, scroll)
│ ── Run ────────────  │
│ ── Share ──────────  │
+──────────────────────+
```

The board must appear above the fold on every supported viewport.

---

## Navigation Model

There is one screen. In-product navigation is entirely local:

- Mode select → board regenerates immediately for today's date.
- Theme select → board regenerates immediately for today's date.
- New puzzle → generates a replay board from current mode/theme.
- Undo → reverses one move.
- Controls toggle → shows/hides setup and secondary panels.
- Share copy → clipboard action.

No routing. No back button. No deep links beyond the game itself.

---

## Information Priority

```
1  Board                     → receives maximum contrast and space
2  Active state / route      → immediate, unmistakable
3  Current combo and score   → visible always, compact
4  Time / mistake pressure   → conditional on mode, enters when relevant
5  Mode and date             → in HUD, secondary weight
6  Setup controls            → available but visually subordinate
7  Lifetime stats            → available behind toggle
8  Solver metrics            → available in Run panel
9  Share output              → passive until complete, then emphasized
```

When the side panel is hidden, the board column is full-width and centered. No information is lost; it is available through the controls toggle.

---

## Content Model

### Puzzle

```
date          ISO date — defines daily seed
mode          easy | medium | hard
themeId       visual grammar identifier
cols, rows    board dimensions
tiles         ordered tile models
solutionRoute generated clearable route
metrics       solver difficulty analysis
```

Lifecycle: `generated → active → completed | failed | replaced`

### Tile

```
id               stable identifier
row, col         board position
layers           visible layer instances (ordered, top-first)
initialLayerCount original depth
bridge           rare connector bonus
decoy            visual similarity flag
```

Lifecycle: `fresh → active → matched → partially-cleared → cleared`

### Layer

```
category    texture | shape | ring | line | dot | mark | border | cutout | corner
motif       visual motif string — drives rendering
color       decorative + semantic token
cue         text cue for colorblind and screen reader support
```

Lifecycle: `visible → matched → dissolving → removed`

---

## Core Flows

### First play

1. Player lands. Board visible, no required interaction to see the game.
2. Player selects any tile. Anchor state activates immediately.
3. UI distinguishes: active tile, legal next tiles (if hints enabled), and cleared tiles.
4. Player selects a tile sharing a visible layer.
5. Shared layer dissolves from both tiles. Combo and score increment.
6. Player continues from the new active tile or picks a new anchor.
7. Board clears → completion state activates.

Critical failure path: Player selects a non-matching tile. Active tile breaks. Combo resets. Status line reads the result plainly. Player can undo or continue.

### Change mode

1. Player opens controls toggle.
2. Selects mode. No confirmation dialog on first change.
3. Board regenerates. Timer, mistake limits, board dimensions, and hints update instantly.
4. If confirmation is ever added, it must trigger only after at least one valid move.

### Complete and share

1. Final layer clears.
2. Completion state activates: board receives a brief registration sweep.
3. Completion panel rises below the board.
4. Share panel border strengthens; copy action is prominent.
5. Copy confirms via status live region.

---

## Layout Rules

Desktop (≥1080px):
- Max content width: 1280px.
- Board column: `minmax(0, 1fr)`.
- Side rail: 296–320px when controls open, hidden otherwise.
- HUD: brand left, metrics center, actions right.

Tablet (768–1079px):
- Side rail collapses to 3-column panel row under the board.
- Board remains full column width.

Mobile (<700px):
- App padding: 8–12px.
- HUD: brand above, score strip below, stacked.
- Board: 100% width.
- Panels stack below board, scroll into view.
- No text overlays tiles under any state.

---

## Wireframe States

Active chain:
```
Active tile:    dark registration edge + internal glow from theme primary
Legal tile:     etched hint marks at inset — not an outer ring
Cleared tile:   translucent ghost, grid slot preserved
Decoy tile:     quieter substrate, no route glow
```

Failure states:
```
No routes:      status line states it plainly, undo and new puzzle remain reachable
Mistake limit:  board locks, cursor communicates lock, actions remain available
Time expired:   board locks, timer reads 0:00, share emphasizes final state
```

---

**Quality gates:**
- [ ] Board appears above fold without scrolling at 360px, 768px, and 1280px.
- [ ] Navigation depth is zero — there is one screen.
- [ ] Priority list has 9 levels; no two levels share a rank.
- [ ] Every core flow has a failure path specified.
- [ ] Mobile layout specifies what is hidden (nothing critical) vs. stacked (secondary panels).
