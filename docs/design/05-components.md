# 05. Components

## Primary Domain Artifact: Layered Tile Sheet

The signature component is the tile. It is not a generic card. It is a stacked translucent sheet with printed layer marks.

Artifact spec:

```
physical reference: translucent acetate puzzle tile / printed film sheet
content zones:      surface, printed layer marks, cue strip, registration corner
wear and life:      fresh -> active -> matched -> partially cleared -> cleared ghost
interaction:        select anchor, reveal legal route, peel shared layers, preserve grid slot
responsive:         square, 100% of grid cell, cue strip condenses on mobile
accessibility:      button semantics, row/column and visible layer cues in aria-label
```

States:

- Fresh: sheet texture, visible printed layers, slight shadow.
- Hover/focus: 1px lift and stronger focus outline.
- Active: dark registration edge plus soft internal glow.
- Hint: etched route mark inside the sheet, not only an outer border.
- Matched: shared layers dissolve from both tiles.
- Cleared: empty translucent slot, reduced opacity, still clickable only if game logic allows anchor behavior.
- Bridge: small registration rivet in corner.
- Decoy: quieter substrate texture, no route-like glow.
- Memory fog: lower-priority printed layers fade, active tile remains readable.

Sizing:

```
desktop min tile: 54px
mobile min tile: 42px target, 36px absolute minimum
radius: 6px desktop, 5px mobile
cue dots: 8-9px desktop, 5-6px mobile
```

Non-negotiable:

- Tile state cannot depend on hue alone.
- Focus-visible must be stronger than hover.
- SVG layer marks must never resize the grid.

## Board Stage

Purpose: holds the grid as a physical work surface.

Sizing:

- Width follows board aspect ratio on desktop.
- 100% width on mobile.
- Padding: 6-12px.
- Max desktop board visual width: 760px unless viewport permits more without hiding panels.

Visual:

- Warm table surface.
- Fine measurement grid.
- Theme accents appear in progress and subtle surface tint only.

States:

- Active: normal.
- Complete: short accent sweep behind board.
- Locked: board opacity remains high; interaction cursor and labels communicate lock.

## HUD

Purpose: brand, puzzle identity, high-value metrics, and actions.

Structure:

- Brand block: mark, Layerloom, mode/date.
- Score strip: Current Combo, Longest Combo, Score, Time if timed, Mistakes if limited.
- Actions: Undo, New puzzle.

Rules:

- Metrics use fixed cards or cells that do not resize when numbers change.
- Time and Mistakes are conditional.
- Undo disabled state must be visibly distinct and keyboard-discoverable.

## Metric Cell

Fields:

- Label: uppercase 11px.
- Value: 22px metric token.

States:

- Default.
- Updated: one brief scale or color transition.
- Critical: Time <= 15 seconds or mistakes left = 1 uses warning color plus text/state, not color only.

## Setup Panel

Controls:

- Mode select.
- Theme select.
- Colorblind cues toggle.

Rules:

- Use native select until a custom menu has full keyboard support.
- Changing mode/theme regenerates board immediately.
- If future confirmation appears, it must be tied to unsaved progress, not every change.

## Select Control

Sizing:

```
height: 38px
radius: 7px
padding: 0 34px 0 10px
```

States:

- Default, hover, focus, disabled.
- Focus ring uses `--color-focus`.

## Toggle

Purpose: binary setting for colorblind cues.

Behavior:

- Entire label row is clickable.
- Checkbox remains accessible.
- Visual treatment should include check state and text.

## Stats Panel

Purpose: secondary run and difficulty information.

Sections:

- Run: Played, Completed, Streak, Best Score.
- Rating: Max Chain, Branching, Dead-end Risk, Bridge Nodes.

Rules:

- Treat as dense data, not promotional cards.
- Use two-column label/value grid.
- Solver metrics use mono numerals where practical.

## Share Result

Purpose: compact result artifact.

Form:

- Printed score slip, not a generic pre block.
- Mono text.
- Copy action with clipboard icon.

States:

- In progress: share text shows current board result but panel remains quiet.
- Complete: panel receives stronger border/accent and copy action emphasis.
- Copied: temporary "Copied" status.
- Clipboard failed: show concise failure copy.

Accessibility:

- Copy button announces success via live region.
- Pre text remains selectable.

## Buttons

Types:

- Icon button: square 38px, lucide icon, title and aria-label.
- Text button: icon plus label for explicit commands.
- Destructive button: not present today.

Rules:

- Use familiar icons for Undo, New puzzle, Copy.
- Buttons have stable dimensions.
- Hover cannot move surrounding layout.

## Progress Meter

Purpose: cleared layer or tile progress.

Visual:

- Thin horizontal strip under board.
- Uses theme gradient only within the meter.
- Width transition 260ms max.

Accessibility:

- `aria-label` includes percent cleared.
- Consider `role="progressbar"` in implementation with min/max/value.

## Empty And Help States

No full tutorial panel should appear by default. If help is added:

- Use a compact overlay or drawer.
- Show one rule and one diagram.
- Dismissal persists locally.

Example:

```
Pick a tile. Continue through tiles that share a visible layer.
```

