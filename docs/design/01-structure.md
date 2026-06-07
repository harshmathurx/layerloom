# 01. Structure

## Product Shape

Layerloom should open directly into the playable puzzle. No landing page, no instructional gate, no marketing surface.

Primary screen:

```
+----------------------------------------------------------------+
| Brand / mode / date          Combo  Best  Score  Time  Actions |
+----------------------------------------------------------------+
|                                                                |
|  Theme + board state                                           |
|  +---------------------------------------------+  +----------+  |
|  |                                             |  | Setup    |  |
|  |              Layered board                  |  | Run      |  |
|  |                                             |  | Share    |  |
|  +---------------------------------------------+  +----------+  |
|  Progress + concise status                                      |
|                                                                |
+----------------------------------------------------------------+
```

Mobile structure:

```
+----------------------------------+
| Brand/date/actions               |
| Combo / Score / Time             |
| Theme/state                      |
| Board                            |
| Progress/status                  |
| Setup                            |
| Run                              |
| Share                            |
+----------------------------------+
```

The board must remain above secondary panels on mobile.

## Navigation

There is one route today: the game screen. In-product navigation is local:

- Mode select changes the puzzle.
- Theme select changes the puzzle.
- New puzzle generates a replay board.
- Undo reverses one move.
- Share copies the current result.

Future routes can exist for archive, profile, and rules, but they are not part of this redesign.

## Information Priority

Priority order:

1. Board
2. Active state and legal route feedback
3. Current combo and score
4. Time or mistake pressure when applicable
5. Mode and date
6. Setup controls
7. Lifetime stats
8. Difficulty solver metrics
9. Share output

This hierarchy means the side panel should be visually quieter than the board, even when it contains useful information.

## Content Model

### Puzzle

Fields:

- `id`: stable generated identifier.
- `date`: ISO date, required.
- `mode`: one of the supported game modes.
- `themeId`: selected visual grammar.
- `cols`, `rows`: board dimensions.
- `tiles`: ordered tile models.
- `solutionRoute`: generated route.
- `metrics`: solver difficulty data.

Lifecycle:

```
generated -> active -> completed | failed | replaced
```

### Tile

Fields:

- `id`: stable tile id.
- `row`, `col`: board position.
- `layers`: visible layer instances.
- `initialLayerCount`: original depth.
- `bridge`: rare connector status.
- `decoy`: visual similarity status.

Lifecycle:

```
fresh -> active -> matched -> partially cleared -> cleared
```

### Layer

Fields:

- `category`: shape, ring, line, texture, dot, mark, border, cutout, corner, symbol.
- `motif`: visual motif string.
- `color`: decorative and semantic visual token.
- `cue`: text cue for accessibility and colorblind support.
- `contrast`: generated contrast score.

Lifecycle:

```
visible -> matched -> dissolving -> removed
```

### Player Stats

Fields:

- `played`, `completed`, `streak`, `bestCombo`, `bestScore`, `lastCompletionDate`, `badges`.

Lifecycle:

```
new -> accumulated -> reset only by user action
```

## User Flows

### First Play

1. Player lands on the daily puzzle.
2. Board is visible without scrolling on desktop and near the top on mobile.
3. Player selects any tile as anchor.
4. UI emphasizes the active tile and, when mode allows, possible next tiles.
5. Player selects a matching tile.
6. Shared layers dissolve from both tiles.
7. Combo and progress respond immediately.

### Change Mode

1. Player opens mode select in Setup.
2. Selects mode.
3. Puzzle regenerates for the current date, theme, and mode.
4. Timer, mistake limits, hints, board size, and stats display update.

Guardrail: changing mode is allowed immediately. If a confirmation is added later, it should only appear after at least one valid move.

### Complete And Share

1. Final layer clears.
2. Board enters completion state.
3. Progress reaches 100%.
4. Share panel moves from passive to celebratory.
5. Copy action confirms success.

## Layout Rules

Desktop:

- Max content width: 1280px.
- Board column owns available space.
- Side rail width: 300-340px.
- HUD uses brand left, score center, actions right.
- Board stage uses stable aspect ratio from `cols / rows`.

Tablet:

- Side rail collapses into a three-column panel row under board.
- Board remains full width with max playable size.

Mobile:

- App padding: 12px.
- HUD wraps score below brand.
- Board width: 100%.
- Panels stack.
- No text may overlay tiles.

## Wireframe States

### Active Chain

```
[Active tile]  dark edge + soft internal glow
[Legal tile]   etched hint mark if hints are on
[Decoy tile]   quieter texture, no false glow
[Cleared tile] translucent ghost, still occupies grid
```

### Failure States

- No routes: status line becomes direct and calm.
- Mistake limit reached: board locks; actions remain available.
- Time expired: board locks; share shows final state.

### Empty And Loading

The game is local and generated synchronously today. If loading is introduced, show the board stage as a faint grid of blank sheets, not a spinner-first screen.

